import { useEffect } from 'react';

const SITE_URL = 'https://litto.vercel.app';

const setMetaTag = (selector, attr, value) => {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const prop = selector.match(/property="([^"]+)"/)?.[1];
      if (prop) el.setAttribute('property', prop);
    } else if (selector.includes('name=')) {
      const name = selector.match(/name="([^"]+)"/)?.[1];
      if (name) el.setAttribute('name', name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const Seo = ({ title, description, path = '/' }) => {
  useEffect(() => {
    const fullUrl = `${SITE_URL}${path === '/' ? '/' : path}`;

    if (title) {
      document.title = title;
      setMetaTag('meta[property="og:title"]', 'content', title);
      setMetaTag('meta[name="twitter:title"]', 'content', title);
    }

    if (description) {
      setMetaTag('meta[name="description"]', 'content', description);
      setMetaTag('meta[property="og:description"]', 'content', description);
      setMetaTag('meta[name="twitter:description"]', 'content', description);
    }

    setMetaTag('meta[property="og:url"]', 'content', fullUrl);
    setMetaTag('meta[name="twitter:url"]', 'content', fullUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);
  }, [title, description, path]);

  return null;
};

export default Seo;
