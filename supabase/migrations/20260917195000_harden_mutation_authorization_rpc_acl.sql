-- ============================================================================
-- DREVAIA OS — Mutation Authorization RPC ACL Hardening
-- Version: v0.8.14.1
-- Purpose:
--   Remove explicit EXECUTE privileges inherited from project-level defaults.
--   The mutation authorization consumption RPC remains server-side only.
-- ============================================================================

REVOKE EXECUTE
ON FUNCTION public.consume_mutation_authorization(text)
FROM anon, authenticated, service_role;

REVOKE EXECUTE
ON FUNCTION public.consume_mutation_authorization(text)
FROM PUBLIC;

COMMENT ON FUNCTION public.consume_mutation_authorization(text)
IS 'DREVAIA OS server-side mutation authorization consumption boundary. EXECUTE is intentionally restricted; no client/API role is granted execution authority.';