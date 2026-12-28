// In-memory cache of the published editorial topics for public pages.
//
// Every guide, catalogue page and the sitemap used to download the whole
// editorial state (about 259 KB) from Supabase on each request. Crawler bursts
// turned that into thousands of full reads a day. This cache keeps the
// published topics in the warm serverless instance:
// - fresh for PUBLIC_CACHE_TTL_MS: no Supabase call at all;
// - after that, one tiny "revision" query decides whether the topics changed;
//   the topics are downloaded again only when the revision moved;
// - concurrent requests share a single refresh (no thundering herd);
// - when Supabase fails, the last good copy keeps being served (up to
//   PUBLIC_CACHE_MAX_STALE_MS) and Supabase is not retried for
//   PUBLIC_CACHE_RETRY_MS, so an outage or a quota block is not amplified.

export const PUBLIC_CACHE_TTL_MS = 120_000;
export const PUBLIC_CACHE_RETRY_MS = 30_000;
export const PUBLIC_CACHE_MAX_STALE_MS = 24 * 3_600_000;

const published = topics => (Array.isArray(topics) ? topics : []).filter(topic => topic?.status === 'published');

/** Loader shared by public handlers: revision check first, topics only when they changed. */
export function publicTopicsLoader(storage) {
  return async previous => {
    if (previous && Number.isSafeInteger(previous.revision) && typeof storage.readRevision === 'function') {
      const revision = await storage.readRevision();
      if (revision === previous.revision) return previous;
    }
    if (typeof storage.readPublic === 'function') {
      const snapshot = await storage.readPublic();
      return {revision:snapshot.revision, topics:published(snapshot.topics)};
    }
    const state = await storage.read();
    return {revision:null, topics:published(state?.topics)};
  };
}

export function createPublicStateCache({load, ttlMs = PUBLIC_CACHE_TTL_MS, retryMs = PUBLIC_CACHE_RETRY_MS, maxStaleMs = PUBLIC_CACHE_MAX_STALE_MS, now = Date.now} = {}) {
  if (typeof load !== 'function') throw new TypeError('A loader is required');
  let entry = null;
  let failedAt = -Infinity;
  let lastError = null;
  let pending = null;
  const view = (value, stale) => ({revision:value.revision, topics:value.topics, stale});

  function refresh() {
    if (!pending) {
      pending = (async () => {
        try {
          const value = await load(entry?.value || null);
          entry = {value, fetchedAt:now()};
          failedAt = -Infinity;
          lastError = null;
          return entry;
        } catch (cause) {
          failedAt = now();
          lastError = cause;
          throw cause;
        } finally {
          pending = null;
        }
      })();
    }
    return pending;
  }

  return {
    async get() {
      const time = now();
      if (entry && time - entry.fetchedAt < ttlMs) return view(entry.value, false);
      const usable = entry && time - entry.fetchedAt < maxStaleMs;
      if (time - failedAt < retryMs) {
        if (usable) return view(entry.value, true);
        throw lastError || Object.assign(new Error('Persistent editorial database unavailable'), {code:'STORE_UNAVAILABLE'});
      }
      try {
        return view((await refresh()).value, false);
      } catch (cause) {
        if (usable) return view(entry.value, true);
        throw cause;
      }
    },
    clear() { entry = null; failedAt = -Infinity; lastError = null; },
  };
}
