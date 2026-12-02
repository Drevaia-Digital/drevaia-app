import "jsr:@supabase/functions-js/edge-runtime.d.ts";

import {
  createSupabaseContext,
} from "@supabase/server";

import { workflowExecutor }
  from "./kernel/WorkflowExecutor.ts";

import {
  configureProviders,
} from "./bootstrap/providers.ts";

import {
  configureWorkflows,
} from "./bootstrap/workflows.ts";

console.log(
  "DREVAIA AI Runtime initialized",
);

/**
 * Bootstrap Runtime
 */
configureProviders();

configureWorkflows();

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods":
    "POST, OPTIONS",
};

Deno.serve(async (req) => {

  try {

    /**
     * CORS preflight.
     *
     * Must be handled before authentication
     * because OPTIONS requests do not carry the
     * user authentication context.
     */
    if (req.method === "OPTIONS") {

      return new Response("ok", {
        headers: corsHeaders,
      });

    }

    /**
     * Authorization header.
     *
     * The request is already protected by
     * verify_jwt = true in Supabase configuration.
     */
    const authorization =
      req.headers.get("Authorization");

    /**
     * Create a request-scoped Supabase context.
     *
     * The resulting Supabase client is associated
     * with the authenticated user and can therefore
     * operate under Row Level Security.
     */
    const {
      data: supabaseContext,
      error: supabaseContextError,
    } =
      await createSupabaseContext(
        req,
        {
          auth: "user",
        },
      );

    if (supabaseContextError) {

      return Response.json(
        {
          success: false,
          error:
            supabaseContextError.message,
        },
        {
          status:
            supabaseContextError.status,
          headers: corsHeaders,
        },
      );

    }

    /**
     * HTTP method validation.
     */
    if (req.method !== "POST") {

      return Response.json(
        {
          success: false,
          error: "Method not allowed.",
        },
        {
          status: 405,
          headers: corsHeaders,
        },
      );

    }

    /**
     * Parse request body.
     */
    const body =
      await req.json();

    /**
     * Validate request body.
     */
    if (
      body === null ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {

      return Response.json(
        {
          success: false,
          error:
            "Request body must be a JSON object.",
        },
        {
          status: 400,
          headers: corsHeaders,
        },
      );

    }

    const {
      workflow,
      input,
    } = body;

    /**
     * Validate workflow.
     */
    if (
      typeof workflow !== "string" ||
      workflow.trim().length === 0
    ) {

      return Response.json(
        {
          success: false,
          error:
            "Workflow is required.",
        },
        {
          status: 400,
          headers: corsHeaders,
        },
      );

    }

    /**
     * Validate input.
     */
    if (
      input === null ||
      typeof input !== "object" ||
      Array.isArray(input)
    ) {

      return Response.json(
        {
          success: false,
          error:
            "Input must be a JSON object.",
        },
        {
          status: 400,
          headers: corsHeaders,
        },
      );

    }

    /**
     * Workflow-specific validation.
     */
    if (
      workflow ===
      "create-editorial-edition"
    ) {

      if (
        typeof input.reflection !== "string" ||
        input.reflection.trim().length === 0
      ) {

        return Response.json(
          {
            success: false,
            error:
              "reflection is required.",
          },
          {
            status: 400,
            headers: corsHeaders,
          },
        );

      }

    }

    /**
     * Rate limit per authenticated user: 10 executions per hour.
     */
    const { data: allowed, error: rateLimitError } =
      await supabaseContext.supabase.rpc(
        "check_my_rate_limit",
        {
          p_scope: "ai-runtime",
          p_max: 10,
          p_window_seconds: 3600,
        },
      );

    if (rateLimitError) {
      console.error("Rate limit check failed:", rateLimitError);
      return Response.json(
        { success: false, error: "Unable to verify usage limit." },
        { status: 500, headers: corsHeaders },
      );
    }

    if (allowed !== true) {
      return Response.json(
        { success: false, error: "Rate limit exceeded. Try again later." },
        { status: 429, headers: corsHeaders },
      );
    }
    console.log(
      `[DREVAIA RUNTIME] Executing workflow: ${workflow}`,
    );

    /**
     * Execute workflow.
     *
     * The Supabase context is currently created
     * at request scope. It will be injected into
     * the persistence layer in the next step.
     */
    const result =
  await workflowExecutor.execute(
    workflow,
    input,
    {
      supabase:
        supabaseContext.supabase,
    },
  );

    console.log(
      "[DREVAIA RUNTIME] Workflow result ready",
    );

    const response =
      Response.json(
        result,
        {
          headers: corsHeaders,
        },
      );

    console.log(
      "[DREVAIA RUNTIME] Response object created",
    );

    return response;

  } catch (error) {

    console.error(
      "===== DREVAIA RUNTIME ERROR =====",
    );

    console.error(error);

    return Response.json(
      {
        success: false,
                error: "Internal error",
      },
      {
        status: 500,
        headers: corsHeaders,
      },
    );

  }

});