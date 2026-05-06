import { getTranslations, setRequestLocale } from 'next-intl/server';
import { About } from '@/components/sections/About';
import { Stats } from '@/components/sections/Stats';
import { Team } from '@/components/sections/Team';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('about'),
    description: 'Learn about our dental clinic, our team, and our commitment to your smile.',
  };
}

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <About />
      <Stats />
      <Team />
    </main>
  );
}
