import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import App from './App';

/**
 * Renders a route to static HTML plus the critical Emotion CSS it needs.
 * Used only at build time by scripts/prerender.js so crawlers get real markup.
 */
export const render = (url: string): { html: string; head: string } => {
  const cache = createCache({ key: 'css' });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache);
  const html = renderToString(
    <StrictMode>
      <CacheProvider value={cache}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </CacheProvider>
    </StrictMode>,
  );
  const head = constructStyleTagsFromChunks(extractCriticalToChunks(html));
  return { html, head };
};
