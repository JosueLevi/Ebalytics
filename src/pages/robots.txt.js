// robots.txt generado con el dominio definido en astro.config.mjs
export function GET(context) {
  const sitemap = new URL('/sitemap-index.xml', context.site).toString();
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
