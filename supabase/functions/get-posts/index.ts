import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const url = new URL(req.url)
    // Paginacion acotada (max. 200 por pagina): evita pedir tablas enteras con pageSize enorme o valores no numericos
    const page = Math.min(Math.max(parseInt(url.searchParams.get('page') || '1') || 1, 1), 10000)
    const pageSize = Math.min(Math.max(parseInt(url.searchParams.get('pageSize') || '10') || 10, 1), 200)
    const platform = (url.searchParams.get('platform') || '').slice(0, 40) || null

    // Usar SERVICE ROLE KEY (no requiere auth del cliente)
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { persistSession: false, autoRefreshToken: false } }
    )

    let query = supabaseClient
      .from('drevaia_posts')
      .select('*', { count: 'exact' })
      .eq('status', 'ready')
      .order('created_at', { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1)

    if (platform) {
      query = query.eq('platform', platform)
    }

    const { data, error, count } = await query
    if (error) throw error

    const response = {
      data,
      pagination: {
        page,
        pageSize,
        total: count,
        totalPages: Math.ceil((count || 0) / pageSize)
      }
    }

    const headers = {
      ...corsHeaders,
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=300',
    }

    return new Response(JSON.stringify(response), { headers })

  } catch (error) {
    console.error('get-posts error:', error)
    return new Response(
      JSON.stringify({ error: 'No se pudieron obtener los posts' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})