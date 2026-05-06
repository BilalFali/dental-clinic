import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Gallery } from '@/components/sections/Gallery';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('gallery'),
    description: 'See real before & after transformations from our dental treatments.',
  };
}

export default async function GalleryPage({ params }: PageProps<'/[locale]/gallery'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Gallery />
    </main>
  );
}
