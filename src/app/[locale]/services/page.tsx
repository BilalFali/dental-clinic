import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Services } from '@/components/sections/Services';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('services'),
    description: 'Explore our comprehensive dental services including general, cosmetic, and specialist care.',
  };
}

export default async function ServicesPage({ params }: PageProps<'/[locale]/services'>) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <Services />
    </main>
  );
}
