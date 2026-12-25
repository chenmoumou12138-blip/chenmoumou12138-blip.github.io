// Network only. Keep the browser's normal cache, cookies, URLs and byte ranges.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

const delays = [400, 1200];
const transient = new Set([408, 500, 502, 503, 504]);

function portfolioRequest(request) {
  if (request.method !== 'GET' || request.cache === 'only-if-cached') return false;
  const { origin, pathname } = new URL(request.url);
  if (origin !== self.location.origin) return false;
  if (request.mode === 'navigate') {
    return /^\/(?:(?:about|webhub|qingteng|smartreport(?:\/case)?|proxima|demo\/(?:qingteng|webhub(?:\/arco-[\w-]+)?))\/)?(?:index\.html)?$/.test(pathname);
  }
  return /^\/(?:assets|fonts|media|demo\/(?:webhub|qingteng))\//.test(pathname) &&
    /\.(?:js|mjs|css|woff2?|ttf|svg|webp|avif|jpe?g|png|gif|ico|mp4|webm|pdf)$/i.test(pathname);
}

async function load(request) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(request);
      // Don't retry missing files, access errors, or override a server's backoff.
      if (!transient.has(response.status) || response.headers.has('Retry-After') ||
          attempt === delays.length || request.signal.aborted) {
        // fetch resolves on headers. Detect truncated assets before the browser
        // caches an import failure. Leave video ranges and downloads streaming.
        if (response.ok && ['document', 'iframe', 'script', 'style', 'font', 'image'].includes(request.destination)) {
          await response.clone().arrayBuffer();
        }
        return response;
      }
      response.body?.cancel().catch(() => {});
    } catch (error) {
      if (attempt === delays.length || request.signal.aborted || error.name === 'AbortError') throw error;
    }
    await new Promise(resolve => setTimeout(resolve, delays[attempt]));
    if (request.signal.aborted) throw request.signal.reason;
  }
}

self.addEventListener('fetch', event => {
  if (portfolioRequest(event.request)) event.respondWith(load(event.request));
});
