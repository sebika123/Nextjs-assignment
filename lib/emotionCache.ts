import createCache from '@emotion/cache';

const isBrowser = typeof document !== 'undefined';

// On the server, every request requires a new cache instance
let serverSideEmotionCache: ReturnType<typeof createCache> | undefined;

export function createEmotionCache() {
  if (isBrowser) {
    // On client, inject before MUI styles so custom styles take precedence
    const insertionPoint = document.querySelector<HTMLElement>('meta[name="emotion-insertion-point"]');
    return createCache({ key: 'mui', insertionPoint: insertionPoint ?? undefined });
  }
  if (!serverSideEmotionCache) {
    serverSideEmotionCache = createCache({ key: 'mui' });
  }
  return serverSideEmotionCache;
}
