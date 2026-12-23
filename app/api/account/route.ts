import { NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { applyApiSecurity, secureResponse, secureErrorResponse } from '@/lib/api-security'

export const dynamic = 'force-dynamic'

/**
 * Cancella l'account di chi fa la richiesta. L'utente si ricava solo dal suo token,
 * mai da un id inviato dal browser.
 */
export async function DELETE(request: NextRequest) {
  // shortcut: rate limit in memoria per istanza, passare a un archivio condiviso se il traffico cresce
  const security = await applyApiSecurity(request)
  if (!security.valid) return security.response!

  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1]
  if (!token) return secureErrorResponse('Unauthorized', 401)

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceRoleKey) {
    console.error('Account deletion: missing server configuration')
    return secureErrorResponse('Server configuration error', 500)
  }

  const admin = createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  const { data, error: userError } = await admin.auth.getUser(token)
  if (userError || !data.user) return secureErrorResponse('Unauthorized', 401)

  // Il profilo va tolto per primo: il suo vincolo può bloccare la cancellazione dell'utente.
  // Punteggi e partite spariscono con l'utente (ON DELETE CASCADE).
  const { error: profileError } = await admin.from('profiles').delete().eq('id', data.user.id)
  const { error: deleteError } = profileError
    ? { error: profileError }
    : await admin.auth.admin.deleteUser(data.user.id)

  if (deleteError) {
    console.error('Account deletion failed:', deleteError.code)
    return secureErrorResponse('Account deletion failed', 500)
  }

  return secureResponse({ deleted: true })
}
