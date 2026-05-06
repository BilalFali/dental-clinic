import { setRequestLocale } from 'next-intl/server';
import { About } from '@/components/sections/About';
import { Stats } from '@/components/sections/Stats';
import { Team } from '@/components/sections/Team';

export function generateMetadata() {
  return {
    title: 'About Us',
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
