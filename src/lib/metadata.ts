import type { Metadata } from 'next';
import { SITE_CONFIG } from './constants';

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  absoluteTitle?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path = '/',
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, SITE_CONFIG.websiteUrl).toString();
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_CONFIG.brandName}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
      locale: 'id_ID',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
    },
  };
}
