// Serve o site estático e leva /painel/api* para o Worker do analytics por dentro da Cloudflare.

// O painel guarda o login na aba: estas travas impedem que outro site o embuta ou que um script de fora rode nele.
// 'unsafe-inline' fica porque o painel tem script e onchange na própria página.
const SEGURANCA_PAINEL = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
};

// /painel/api → /api/painel; /painel/api/boas-vindas → /api/boas-vindas (o analytics só atende /api por aqui)
function caminhoNoAnalytics(pathname) {
  const resto = pathname.slice('/painel/api'.length);
  return resto ? `/api${resto}` : '/api/painel';
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 308); // 308 mantém método e corpo
    }
    if (url.pathname === '/painel/api' || url.pathname.startsWith('/painel/api/')) {
      const pedido = new Request(new URL(caminhoNoAnalytics(url.pathname) + url.search, 'https://analytics'), req);
      // o limite de tentativas do analytics é por IP: vai explícito, para não cair todo mundo no mesmo balde
      pedido.headers.set('X-IP-Do-Visitante', req.headers.get('CF-Connecting-IP') || '');
      return env.ANALYTICS.fetch(pedido);
    }
    const resposta = await env.ASSETS.fetch(req);
    if (!url.pathname.startsWith('/painel')) return resposta;
    const comTravas = new Response(resposta.body, resposta);
    for (const [nome, valor] of Object.entries(SEGURANCA_PAINEL)) comTravas.headers.set(nome, valor);
    return comTravas;
  },
};
