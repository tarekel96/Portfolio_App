import { Helmet } from 'react-helmet-async';
import { site } from '../content';

interface SeoProps {
  /** Page title. The site name is appended automatically unless `exact`. */
  title: string;
  description?: string;
  /** Path relative to the site root, e.g. "/work/document-intelligence". */
  path?: string;
  /** Use the title verbatim instead of appending the site name. */
  exact?: boolean;
}

export function Seo({ title, description = site.description, path = '/', exact }: SeoProps) {
  const fullTitle = exact ? title : `${title} — Tarek El-Hajjaoui`;
  const url = `${site.url}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Tarek El-Hajjaoui" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${site.url}${site.image}`} />

      {/* `summary`, not `summary_large_image`: the preview image is a square
          portrait, which a wide card would crop badly. */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${site.url}${site.image}`} />
    </Helmet>
  );
}
