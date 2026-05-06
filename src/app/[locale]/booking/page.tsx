import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Booking } from '@/components/sections/Booking';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: t('booking'),
    description: 'Book your dental appointment online in just a few simple steps.',
  };
}

export default async function BookingPage({ params }: PageProps<'/[locale]/booking'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Booking />
    </main>
  );
}
