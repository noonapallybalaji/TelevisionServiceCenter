import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { PAGES, getPageMeta, renderHeadTags, absoluteUrl } from './seo/meta';

export function render(url: string): { html: string; head: string } {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: renderHeadTags(getPageMeta(url)) };
}

export const routes = PAGES.map((p) => p.path);
export const sitemapEntries = PAGES.filter((p) => p.sitemap && !p.noindex).map((p) => ({
  loc: absoluteUrl(p.canonical ?? p.path),
  ...p.sitemap!,
}));
export { absoluteUrl };
