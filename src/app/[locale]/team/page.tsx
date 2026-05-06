import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Team } from '@/components/sections/Team';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('team'),
    description: 'Meet our team of experienced dental professionals dedicated to your oral health.',
  };
}

export default async function TeamPage({ params }: PageProps<'/[locale]/team'>) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <Team />
    </main>
  );
}
