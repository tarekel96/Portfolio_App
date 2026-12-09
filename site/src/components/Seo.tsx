import { useLayoutEffect } from 'react';
import { profile, site } from '../content';

interface SeoProps {
  title: string;
  description?: string;
  path?: string;
  exact?: boolean;
}

export function Seo({ title, description = site.description, path = '/', exact }: SeoProps) {
  const fullTitle = exact ? title : `${title} — ${profile.name}`;
  const url = `${site.url}${path}`;

  // Update the static tags from index.html so route changes keep one value per field.
  useLayoutEffect(() => {
    document.title = fullTitle;
    document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url);

    const fields = {
      'name="description"': description,
      'property="og:title"': fullTitle,
      'property="og:description"': description,
      'property="og:url"': url,
      'property="og:image"': `${site.url}${site.image}`,
      'name="twitter:title"': fullTitle,
      'name="twitter:description"': description,
      'name="twitter:image"': `${site.url}${site.image}`,
    };

    for (const [attribute, content] of Object.entries(fields)) {
      document.head.querySelector(`meta[${attribute}]`)?.setAttribute('content', content);
    }
  }, [description, fullTitle, url]);

  return null;
}
