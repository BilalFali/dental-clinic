import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Pricing } from '@/components/sections/Pricing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('pricing'),
    description: 'Transparent dental pricing with no hidden fees. View all service costs and payment options.',
  };
}

export default async function PricingPage({ params }: PageProps<'/[locale]/pricing'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Pricing />
    </main>
  );
}
