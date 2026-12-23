/**
 * Cancellazione dell'account: solo il proprietario del token, mai un id scelto dal client
 */
import { NextRequest } from 'next/server'
import { DELETE } from '@/app/api/account/route'

const getUser = jest.fn()
const deleteUser = jest.fn()
const eq = jest.fn()

jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: {
      getUser: (t: string) => getUser(t),
      admin: { deleteUser: (id: string) => deleteUser(id) },
    },
    from: () => ({ delete: () => ({ eq: (c: string, v: string) => eq(c, v) }) }),
  }),
}))

let ip = 0
const richiesta = (headers: Record<string, string> = {}) =>
  new NextRequest('http://localhost/api/account?id=vittima', {
    method: 'DELETE',
    headers: { host: 'localhost', origin: 'http://localhost', 'x-forwarded-for': `10.0.0.${++ip}`, ...headers },
  })

describe('DELETE /api/account', () => {
  const env = process.env

  beforeEach(() => {
    process.env = { ...env, NEXT_PUBLIC_SUPABASE_URL: 'http://db.test', SUPABASE_SERVICE_ROLE_KEY: 'finta' }
    jest.clearAllMocks()
    jest.spyOn(console, 'error').mockImplementation(() => {})
    getUser.mockResolvedValue({ data: { user: { id: 'io' } }, error: null })
    deleteUser.mockResolvedValue({ error: null })
    eq.mockResolvedValue({ error: null })
  })
  afterAll(() => {
    process.env = env
  })

  it('rifiuta chi non ha un token', async () => {
    expect((await DELETE(richiesta())).status).toBe(401)
    expect(deleteUser).not.toHaveBeenCalled()
  })

  it('rifiuta un token non valido', async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: { message: 'bad jwt' } })
    expect((await DELETE(richiesta({ authorization: 'Bearer falso' }))).status).toBe(401)
    expect(eq).not.toHaveBeenCalled()
    expect(deleteUser).not.toHaveBeenCalled()
  })

  it('rifiuta le richieste da un altro sito', async () => {
    const r = await DELETE(richiesta({ authorization: 'Bearer ok', origin: 'https://evil.test' }))
    expect(r.status).toBe(403)
    expect(deleteUser).not.toHaveBeenCalled()
  })

  it("cancella solo l'account del token", async () => {
    expect((await DELETE(richiesta({ authorization: 'Bearer ok' }))).status).toBe(200)
    expect(getUser).toHaveBeenCalledWith('ok')
    expect(eq).toHaveBeenCalledWith('id', 'io')
    expect(deleteUser).toHaveBeenCalledWith('io')
  })

  it('segnala un errore se la cancellazione non riesce', async () => {
    deleteUser.mockResolvedValue({ error: { code: 'x' } })
    expect((await DELETE(richiesta({ authorization: 'Bearer ok' }))).status).toBe(500)
  })
})
