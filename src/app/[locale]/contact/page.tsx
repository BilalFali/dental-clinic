import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Contact } from '@/components/sections/Contact';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('contact'),
    description: 'Get in touch with our dental clinic. We are here to help you.',
  };
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Contact />
    </main>
  );
}
