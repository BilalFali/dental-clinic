import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DemoBar } from '@/components/layout/DemoBar';
import { ScrollProgress, BackToTop } from '@/components/layout/ScrollProgress';
import { ThemeSwitcher } from '@/components/layout/ThemeSwitcher';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import '@/styles/globals.css';
import {
  Inter,
  Plus_Jakarta_Sans,
  DM_Sans,
  Cormorant_Garamond,
  Quicksand,
  Nunito,
  Space_Grotesk,
} from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});
const quicksand = Quicksand({ subsets: ['latin'], variable: '--font-quicksand', display: 'swap' });
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://dental-template.vercel.app'),
  title: { default: 'DentalCare Pro — Premium Dental Template', template: '%s | DentalCare Pro' },
  description: 'Premium multi-theme dental clinic website template.',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const fontVars = [
    inter.variable,
    plusJakarta.variable,
    dmSans.variable,
    cormorant.variable,
    quicksand.variable,
    nunito.variable,
    spaceGrotesk.variable,
  ].join(' ');

  return (
    <html lang={locale} dir={dir} className={fontVars} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <NextThemesProvider attribute="class" defaultTheme="light" enableSystem>
            <ThemeProvider defaultTheme="dently">
              <ScrollProgress />
              <DemoBar />
              <Navbar />
              <div className="min-h-screen">{children}</div>
              <Footer />
              <ThemeSwitcher />
              <WhatsAppButton />
              <BackToTop />
            </ThemeProvider>
          </NextThemesProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
