import { useEffect } from 'react';
import { ROUTE_SEO } from '../data/site.js';

export function usePageSeo(path: keyof typeof ROUTE_SEO | string, customTitle?: string) {
  useEffect(() => {
    const entry = ROUTE_SEO[path as keyof typeof ROUTE_SEO] || ROUTE_SEO['/'];
    const title = customTitle || entry.title;
    const description = entry.description;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }, [path, customTitle]);
}
