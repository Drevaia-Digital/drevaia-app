BEGIN;

-- Restrict direct execution of the trigger function by client roles.
REVOKE EXECUTE
ON FUNCTION public.enqueue_book_ai_job()
FROM PUBLIC, anon, authenticated;

-- Preserve the service role's existing explicit EXECUTE grant.
GRANT EXECUTE
ON FUNCTION public.enqueue_book_ai_job()
TO service_role;

-- Harden the SECURITY DEFINER execution environment.
ALTER FUNCTION public.enqueue_book_ai_job()
SET search_path = pg_catalog, public, pg_temp;

COMMIT;
