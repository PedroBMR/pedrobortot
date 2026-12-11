# pedrobortot.com.br

Vitrine de venda de sites. Uma página, HTML puro, sem build e sem dependência.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | a página inteira — texto, CSS e JS embutidos |
| `privacidade.html` | como o site trata dados de quem visita; o aviso do contador aponta para ela |
| `assets/ga.js` | Google Analytics, que só liga depois do Aceitar do aviso |
| `404.html` | quem cai num endereço que não existe (inclusive os do portfólio antigo) |
| `assets/fonts/` | as 4 fontes, auto-hospedadas — a página não chama o Google Fonts |
| `assets/prints/` | prints dos sites de cliente usados como exemplo |
| `CNAME` | domínio do Pages |
| `.nojekyll` | desliga o Jekyll do Pages |

## Publicar

Desde 07/12/2026 o site roda na Cloudflare (Worker `pedrobortot`, arquivos estáticos + `_worker/`).
O push no GitHub só guarda o código; quem publica é:

```bash
../analytics-proprio/node_modules/.bin/wrangler deploy
```

| Arquivo | O que é |
|---|---|
| `_worker/index.js` | www → sem www, e `/painel/api` repassado ao Worker `analytics-proprio` |
| `painel/` | página de login do painel de visitas e logos dos clientes (`painel/marcas/`) |
| `wrangler.jsonc` | domínios e ligações do Worker |
| `.assetsignore` | o que não vai para o ar |

O workflow do GitHub Pages ficou só manual, como plano B.

## Ver local

```bash
python -m http.server 4322
```

## Histórico

O portfólio/currículo em Astro que ficava aqui até setembro de 2026 está no branch
`portfolio-astro`.
