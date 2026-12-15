const KV_KEY = 'page_comments_v1'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...CORS_HEADERS,
    },
  })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/api/comments') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS })
      }

      if (!env?.COMMENTS_KV) {
        return jsonResponse(
          { error: 'KV namespace COMMENTS_KV não configurado nos Bindings do Worker.' },
          503
        )
      }

      if (request.method === 'GET') {
        try {
          const stored = await env.COMMENTS_KV.get(KV_KEY, 'json')
          const comments = Array.isArray(stored) ? stored : []
          return jsonResponse({ comments })
        } catch {
          return jsonResponse({ error: 'Falha ao ler comentários do Cloudflare KV.' }, 500)
        }
      }

      if (request.method === 'PUT') {
        try {
          const body = await request.json()
          const list = Array.isArray(body) ? body : Array.isArray(body?.comments) ? body.comments : null

          if (!list) {
            return jsonResponse({ error: 'Payload inválido: esperado array de comentários.' }, 400)
          }

          const sanitized = list
            .filter(
              (item) =>
                item &&
                typeof item === 'object' &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .slice(0, 500)

          await env.COMMENTS_KV.put(KV_KEY, JSON.stringify(sanitized))
          return jsonResponse({ ok: true, count: sanitized.length })
        } catch {
          return jsonResponse({ error: 'Falha ao salvar comentários no Cloudflare KV.' }, 500)
        }
      }

      return jsonResponse({ error: 'Método não permitido.' }, 405)
    }

    if (env?.ASSETS) {
      return env.ASSETS.fetch(request)
    }

    return new Response('Not Found', { status: 404 })
  },
}
