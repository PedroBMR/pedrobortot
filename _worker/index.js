// Serve o site estático e leva /painel/api para o Worker do analytics por dentro da Cloudflare.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/painel/api') {
      return env.ANALYTICS.fetch(new Request(new URL('/api/painel' + url.search, 'https://analytics'), req));
    }
    return env.ASSETS.fetch(req);
  },
};
