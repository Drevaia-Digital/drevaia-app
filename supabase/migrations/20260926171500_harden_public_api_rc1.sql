-- ============================================================
-- DREVAIA OS RC1
-- Public API / Data API Hardening
--
-- Scope:
--   - Harden client-facing grants
--   - Remove unintended public access to internal tables
--   - Preserve legitimate public read/insert flows
--   - Add owner-scoped profiles policies
--   - Harden client-facing EXECUTE privileges for internal cleanup functions
--   - Harden future default privileges for postgres-created objects
--
-- IMPORTANT:
--   This migration intentionally does NOT modify:
--     - service_role operational privileges
--     - mutation_authorizations security model
--     - ai_projects existing RLS policies
--     - public content policies
--     - application code
-- ============================================================


-- ============================================================
-- 1. FUTURE OBJECTS: DEFAULT PRIVILEGES
-- ============================================================

-- New tables created by postgres in public must not automatically
-- receive client access.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
REVOKE SELECT, INSERT, UPDATE, DELETE
ON TABLES
FROM anon, authenticated;

-- New functions created by postgres must not automatically become
-- callable by client roles.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
REVOKE EXECUTE
ON FUNCTIONS
FROM anon, authenticated;

-- New sequences must not automatically become client-accessible.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
REVOKE USAGE, SELECT
ON SEQUENCES
FROM anon, authenticated;


-- ============================================================
-- 2. AI JOBS — INTERNAL WORK QUEUE
-- ============================================================

-- Remove the confirmed public read policy.
DROP POLICY IF EXISTS "Allow anon read ai_jobs"
ON public.ai_jobs;

-- No direct client access to the queue.
REVOKE ALL
ON TABLE public.ai_jobs
FROM anon, authenticated;

-- Keep the existing service_role policy and privileges intact.


-- ============================================================
-- 3. AI CACHE — INTERNAL
-- ============================================================

REVOKE ALL
ON TABLE public.ai_cache
FROM anon, authenticated;


-- ============================================================
-- 4. AUTOMATIONS — INTERNAL
-- ============================================================

REVOKE ALL
ON TABLE public.automations
FROM anon, authenticated;


-- ============================================================
-- 5. RATE LIMITS — INTERNAL
-- ============================================================

REVOKE ALL
ON TABLE public.rate_limits
FROM anon, authenticated;


-- ============================================================
-- 6. USER ROLES — AUTHORIZATION INTERNAL
-- ============================================================

REVOKE ALL
ON TABLE public.user_roles
FROM anon, authenticated;


-- ============================================================
-- 7. AI PROJECTS — USER-OWNED
-- ============================================================

-- Preserve the existing owner-scoped RLS policies while reducing
-- client privileges to the operations required by the application.
REVOKE ALL
ON TABLE public.ai_projects
FROM anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLE public.ai_projects
TO authenticated;


-- ============================================================
-- 8. PROFILES — USER-OWNED
-- ============================================================

REVOKE ALL
ON TABLE public.profiles
FROM anon, authenticated;

GRANT SELECT, INSERT, UPDATE
ON TABLE public.profiles
TO authenticated;

DROP POLICY IF EXISTS "Users can read own profile"
ON public.profiles;

DROP POLICY IF EXISTS "Users can insert own profile"
ON public.profiles;

DROP POLICY IF EXISTS "Users can update own profile"
ON public.profiles;

CREATE POLICY "Users can read own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING ((SELECT auth.uid()) = id);

CREATE POLICY "Users can insert own profile"
ON public.profiles
FOR INSERT
TO authenticated
WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING ((SELECT auth.uid()) = id)
WITH CHECK ((SELECT auth.uid()) = id);


-- ============================================================
-- 9. PUBLIC BOOK CATALOG
-- ============================================================

REVOKE ALL
ON TABLE public.books
FROM anon, authenticated;

GRANT SELECT
ON TABLE public.books
TO anon, authenticated;


-- ============================================================
-- 10. PUBLIC BLOG POSTS
-- ============================================================

REVOKE ALL
ON TABLE public.blog_posts
FROM anon, authenticated;

GRANT SELECT
ON TABLE public.blog_posts
TO anon, authenticated;


-- ============================================================
-- 11. PUBLIC DREVAIA POSTS
-- ============================================================

REVOKE ALL
ON TABLE public.drevaia_posts
FROM anon, authenticated;

GRANT SELECT
ON TABLE public.drevaia_posts
TO anon, authenticated;


-- ============================================================
-- 12. SUBSCRIBERS
-- ============================================================

-- Public visitors need INSERT only.
REVOKE ALL
ON TABLE public.subscribers
FROM anon, authenticated;

GRANT INSERT
ON TABLE public.subscribers
TO anon;


-- ============================================================
-- 13. INTERNAL FUNCTION EXECUTION
-- ============================================================

-- These cleanup helpers are internal infrastructure and are not
-- public RPC APIs. Remove their default PUBLIC EXECUTE privilege
-- and explicit client-role EXECUTE privileges.

REVOKE EXECUTE
ON FUNCTION public.cleanup_expired_cache()
FROM PUBLIC, anon, authenticated;

REVOKE EXECUTE
ON FUNCTION public.cleanup_old_rate_limits()
FROM PUBLIC, anon, authenticated;

-- Trigger/event-trigger infrastructure functions are intentionally
-- left unchanged in RC1. Their execution model is coupled to
-- database trigger infrastructure and is outside this ACL hardening.


-- ============================================================
-- 14. PUBLIC RPC — KEEP AVAILABLE
-- ============================================================

-- Legitimate public read RPC for ready Drevaia posts.
GRANT EXECUTE
ON FUNCTION public.get_posts_paginated(integer, integer, text)
TO anon, authenticated;


-- ============================================================
-- 15. MUTATION AUTHORIZATION
-- ============================================================

-- Intentionally untouched.
-- Existing hardened ACL/policy remains authoritative.


-- ============================================================
-- END RC1 PUBLIC API HARDENING
-- ============================================================