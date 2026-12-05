import { createPageMetadata } from '@/lib/metadata';
import { CareerPage } from '@/views/CareerPage';

export const metadata = createPageMetadata({
  title: 'Career at SMLONE',
  description:
    'Build Your Future with SMLONE. Exciting career opportunities at SMLONE are coming soon. Stay tuned for updates!',
  path: '/career',
});

export default function CareerRoutePage() {
  return <CareerPage />;
}

