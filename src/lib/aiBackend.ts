import { supabase } from "@/lib/supabase";

/**
 * Recomendaciones por similitud (Edge Function `ai-recommendations`).
 * Se usa el cliente de Supabase para que la peticion incluya la cabecera
 * Authorization/apikey que exige la funcion (verify_jwt = true).
 */
export async function getAIRecommendations(book: unknown): Promise<Array<{ id: string }>> {
  try {
    const { data, error } = await supabase.functions.invoke("ai-recommendations", {
      body: { book },
    });

    if (error) {
      console.error("AI error:", error);
      return [];
    }

    return Array.isArray(data) ? (data as Array<{ id: string }>) : [];
  } catch (err) {
    console.error("AI error:", err);
    return [];
  }
}
