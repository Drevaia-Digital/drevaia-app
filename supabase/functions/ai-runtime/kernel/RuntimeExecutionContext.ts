import type {
  SupabaseContext,
} from "@supabase/server";

/**
 * Request-scoped Runtime context.
 *
 * Carries infrastructure dependencies that belong
 * exclusively to the current authenticated execution.
 *
 * This context must never be stored in global state.
 */
export interface RuntimeExecutionContext {
  supabase: SupabaseContext["supabase"];
}
