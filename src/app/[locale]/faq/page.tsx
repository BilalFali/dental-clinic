import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FAQ } from '@/components/sections/FAQ';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('faq'),
    description: 'Answers to frequently asked questions about our dental services and appointments.',
  };
}

export default async function FAQPage({ params }: PageProps<'/[locale]/faq'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <FAQ />
    </main>
  );
}
