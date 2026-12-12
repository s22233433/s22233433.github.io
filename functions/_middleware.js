const INTERNAL_PREFIXES = [
  '/tests/',
  '/docs/',
  '/workers/',
  '/artifacts/',
  '/migrations/',
  '/.github/',
  '/.wrangler/'
];

const INTERNAL_FILES = new Set([
  '/tests',
  '/docs',
  '/workers',
  '/artifacts',
  '/migrations',
  '/wrangler.toml',
  '/_config.yml',
  '/.assetsignore',
  '/readme.md'
]);

const isInternalToolScript = (path) => /^\/tools\/[^/]+\.mjs$/.test(path);

export async function onRequest(context) {
  const path = new URL(context.request.url).pathname.toLowerCase();
  // Retired quote templates are not public assets. Keep old bookmarks useful.
  if (/^\/mytools\/quote-generator(?:\/|$)/.test(path)) {
    if (/^\/mytools\/quote-generator(?:\/v1)?(?:\/index(?:\.html)?)?\/?$/.test(path)) {
      return Response.redirect(new URL('/tools/quotation-generator/', context.request.url), 302);
    }
    return new Response('Not Found', { status: 404, headers: { 'cache-control': 'no-store' } });
  }
  if (
    INTERNAL_FILES.has(path) ||
    INTERNAL_PREFIXES.some((prefix) => path.startsWith(prefix)) ||
    isInternalToolScript(path)
  ) {
    return new Response('Not Found', {
      status: 404,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'cache-control': 'no-store',
        'x-robots-tag': 'noindex, nofollow'
      }
    });
  }
  return context.next();
}
