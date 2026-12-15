import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header, TopBar } from './Header';
import { Footer } from './Footer';
import { FloatingWhatsApp, MobileContactBar } from './blocks';
import { getPageMeta, absoluteUrl } from '../seo/meta';

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps document head in sync during client-side navigation (prerendered HTML already has it). */
function useHeadSync() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const meta = getPageMeta(pathname);
    const canonical = absoluteUrl(meta.canonical ?? meta.path);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', canonical);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', canonical);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
    (meta.jsonLd ?? []).forEach((ld) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify(ld);
      document.head.appendChild(s);
    });
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
}

export function Layout() {
  useHeadSync();
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <Header />
      <main id="main" className="flex-1 pb-[4.5rem] md:pb-0" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileContactBar />
    </div>
  );
}
