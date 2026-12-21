import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metadataFor } from './pageMetadata';

function setTag(selector, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
}

function removeTag(selector) {
  document.head.querySelector(selector)?.remove();
}

export default function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = metadataFor(pathname);
    document.title = meta?.title || 'Sheer Health';
    if (meta?.description) setTag('meta[name="description"]', { name: 'description', content: meta.description });
    else removeTag('meta[name="description"]');
    if (meta?.canonical) setTag('link[rel="canonical"]', { rel: 'canonical', href: meta.canonical });
    else removeTag('link[rel="canonical"]');
    for (const [property, content] of Object.entries({
      'og:title': meta?.canonical && meta.title,
      'og:description': meta?.canonical && meta.description,
      'og:url': meta?.canonical,
    })) {
      const selector = 'meta[property="' + property + '"]';
      if (content) setTag(selector, { property, content });
      else removeTag(selector);
    }
    if (meta?.robots) setTag('meta[name="robots"]', { name: 'robots', content: meta.robots });
    else removeTag('meta[name="robots"]');
  }, [pathname]);
  return null;
}
