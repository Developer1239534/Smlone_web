import { FAQS } from '@/data/faqs';
import { createPageMetadata } from '@/lib/metadata';
import { LandingPage } from '@/views/LandingPage';

export const metadata = createPageMetadata({
  title: 'SMLONE INDONESIA | SKILL MANNER & LIFE',
  description:
    'SMLONE: lembaga pendidikan dan pengembangan SDM berbasis SKILL, MANNER, dan LIFE untuk Core & Orator, Professional, dan Corporate di Medan.',
  path: '/',
  absoluteTitle: true,
});

export default function HomePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingPage />
    </>
  );
}
