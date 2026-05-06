import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Reviews } from '@/components/sections/Reviews';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('reviews'),
    description: 'Read what our patients say about their experience at our dental clinic.',
  };
}

export default async function ReviewsPage({ params }: PageProps<'/[locale]/reviews'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Reviews />
    </main>
  );
}
