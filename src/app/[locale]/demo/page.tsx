import { getTranslations } from 'next-intl/server';
import { DemoView } from './DemoView';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Demo' });
  return {
    title: `Dental Clinic | ${t('title')}`,
  };
}

export default function DemoPage() {
  return <DemoView />;
}
