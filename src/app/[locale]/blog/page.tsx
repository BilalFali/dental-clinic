import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Blog } from '@/components/sections/Blog';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('blog'),
    description: 'Dental health tips, guides and the latest news from our expert team.',
  };
}

export default async function BlogPage({ params }: PageProps<'/[locale]/blog'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Blog />
    </main>
  );
}
