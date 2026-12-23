-- Account e punteggi
-- Esegui questo script una volta nel SQL Editor del progetto Supabase, dopo gli altri.
-- Non cancella e non modifica dati esistenti. Si può rieseguire senza problemi.

BEGIN;

-- 1. Cancellando un utente si cancella anche il suo profilo
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_id_fkey;
ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- 2. Nome utente dei nuovi account: quello scelto, altrimenti uno generico (mai ricavato dall'email)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  scelto TEXT := TRIM(COALESCE(NEW.raw_user_meta_data->>'username', ''));
BEGIN
  IF scelto !~ '^[a-zA-Z0-9][a-zA-Z0-9_-]{1,28}[a-zA-Z0-9]$'
     OR EXISTS (SELECT 1 FROM public.profiles WHERE username = scelto) THEN
    scelto := 'giocatore-' || LEFT(MD5(NEW.id::text), 12);
  END IF;

  INSERT INTO public.profiles (id, username) VALUES (NEW.id, scelto);
  RETURN NEW;
END;
$$;

-- 3. La vecchia funzione di riparazione dei profili non deve essere chiamabile dal sito
DO $$
BEGIN
  IF to_regprocedure('public.create_missing_profiles()') IS NOT NULL THEN
    REVOKE ALL ON FUNCTION public.create_missing_profiles() FROM PUBLIC, anon, authenticated;
  END IF;
END $$;

-- 4. Data e punteggio della partita li decide il database, non il browser
CREATE OR REPLACE FUNCTION public.prepara_partita()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.created_at := NOW();
  NEW.score := NEW.round_1_best_error + NEW.round_2_best_error + NEW.round_3_best_error;

  IF (SELECT COUNT(*) FROM public.game_sessions
      WHERE user_id = NEW.user_id AND created_at > NOW() - INTERVAL '1 minute') >= 10 THEN
    RAISE EXCEPTION 'Troppe partite in un minuto';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS prepara_partita ON public.game_sessions;
CREATE TRIGGER prepara_partita
  BEFORE INSERT ON public.game_sessions
  FOR EACH ROW EXECUTE FUNCTION public.prepara_partita();

-- 5. Il miglior punteggio lo aggiorna il database quando viene salvata una partita
CREATE OR REPLACE FUNCTION public.aggiorna_miglior_punteggio()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.scores AS s (user_id, best_score)
  VALUES (NEW.user_id, NEW.score)
  ON CONFLICT (user_id) DO UPDATE
    SET best_score = EXCLUDED.best_score, updated_at = NOW()
    WHERE EXCLUDED.best_score < s.best_score;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS aggiorna_miglior_punteggio ON public.game_sessions;
CREATE TRIGGER aggiorna_miglior_punteggio
  AFTER INSERT ON public.game_sessions
  FOR EACH ROW EXECUTE FUNCTION public.aggiorna_miglior_punteggio();

-- 6. Regole: il browser salva solo partite plausibili e non scrive più direttamente i record
DROP POLICY IF EXISTS "Users can insert their own score" ON public.scores;
DROP POLICY IF EXISTS "Users can update their own score" ON public.scores;
DROP POLICY IF EXISTS "Users can update their own game sessions" ON public.game_sessions;
DROP POLICY IF EXISTS "Users can insert their own game sessions" ON public.game_sessions;
CREATE POLICY "Users can insert their own game sessions" ON public.game_sessions
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND round_1_target BETWEEN 1 AND 15 AND round_1_best_error BETWEEN 0 AND 50
    AND round_2_target BETWEEN 1 AND 15 AND round_2_best_error BETWEEN 0 AND 50
    AND round_3_target BETWEEN 1 AND 15 AND round_3_best_error BETWEEN 0 AND 50
  );

COMMIT;
