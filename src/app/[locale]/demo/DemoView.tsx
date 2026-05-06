'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { clinics } from '@/lib/demo-data/clinics';
import { themes } from '@/lib/themes/index';
import { Palette, Globe, Layout, Smartphone, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function DemoView() {
  const { theme, setTheme } = useTheme();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  
  const [activeClinicId, setActiveClinicId] = useState('paris');
  const [mounted, setMounted] = useState(false);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('demo-clinic');
    if (saved) setActiveClinicId(saved);
  }, []);

  const handleClinicChange = (id: string) => {
    setActiveClinicId(id);
    localStorage.setItem('demo-clinic', id);
  };

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale as any });
  };

  if (!mounted) return null;

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-gray-50 dark:bg-gray-900 rtl:flex-row-reverse">
      {/* Left Sidebar */}
      <div className="w-80 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 p-6 flex flex-col overflow-y-auto rtl:border-l rtl:border-r-0">
        <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Theme Editor</h2>
        
        {/* Theme Picker */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4 text-gray-600 dark:text-gray-400">
            <Palette size={18} />
            <h3 className="font-semibold uppercase text-xs tracking-wider">Select Theme</h3>
          </div>
          <div className="space-y-3">
            {themes.map(t => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                  theme === t.id 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-sm' 
                    : 'border-gray-200 dark:border-gray-800 hover:border-blue-300'
                }`}
              >
                <span className="font-medium">{t.name}</span>
                <div className="flex space-x-1 rtl:space-x-reverse">
                  <span className="w-4 h-4 rounded-full" style={{ backgroundColor: getThemeColor(t.id, 'primary') }} />
                  <span className="w-4 h-4 rounded-full" style={{ backgroundColor: getThemeColor(t.id, 'accent') }} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Clinic Profile Picker */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4 text-gray-600 dark:text-gray-400">
            <Layout size={18} />
            <h3 className="font-semibold uppercase text-xs tracking-wider">Demo Content</h3>
          </div>
          <div className="space-y-3">
            {clinics.map(c => (
              <button
                key={c.id}
                onClick={() => handleClinicChange(c.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  activeClinicId === c.id 
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20 shadow-sm' 
                    : 'border-gray-200 dark:border-gray-800 hover:border-green-300'
                }`}
              >
                <div className="font-medium text-sm">{c.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{c.address.split(',')[0]}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Language Picker */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4 text-gray-600 dark:text-gray-400">
            <Globe size={18} />
            <h3 className="font-semibold uppercase text-xs tracking-wider">Language & RTL</h3>
          </div>
          <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            {['en', 'fr', 'ar'].map(l => (
              <button
                key={l}
                onClick={() => handleLocaleChange(l)}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                  locale === l ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-800">
          <Button className="w-full bg-[#82b440] hover:bg-[#6f9a37] text-white mb-3">Buy on Envato</Button>
          <Button variant="outline" className="w-full">Documentation</Button>
        </div>
      </div>

      {/* Right Preview */}
      <div className="flex-1 flex flex-col bg-gray-200/50 dark:bg-black/50 overflow-hidden relative">
        <div className="h-14 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center space-x-4">
          <button 
            onClick={() => setDevice('desktop')}
            className={`p-2 rounded-md ${device === 'desktop' ? 'bg-gray-100 dark:bg-gray-800 text-blue-600' : 'text-gray-500'}`}
          >
            <Monitor size={20} />
          </button>
          <button 
            onClick={() => setDevice('mobile')}
            className={`p-2 rounded-md ${device === 'mobile' ? 'bg-gray-100 dark:bg-gray-800 text-blue-600' : 'text-gray-500'}`}
          >
            <Smartphone size={20} />
          </button>
        </div>
        <div className={`flex-1 overflow-auto p-4 md:p-8 flex items-start justify-center transition-all duration-300`}>
          <div 
            className={`bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 transition-all duration-500 ${
              device === 'mobile' ? 'w-[375px] h-[812px]' : 'w-full h-full'
            }`}
          >
            <iframe 
              src={`/${locale}`} 
              className="w-full h-full border-none"
              title="Live Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function getThemeColor(themeId: string, color: 'primary' | 'accent') {
  const colors: Record<string, Record<string, string>> = {
    prestige: { primary: '#1A6B72', accent: '#C8A96E' },
    fresh: { primary: '#00B4A6', accent: '#FF6B6B' },
    trust: { primary: '#4A90D9', accent: '#1E3A5F' },
    warm: { primary: '#D4845A', accent: '#8B5E3C' },
    bold: { primary: '#0066FF', accent: '#FFD60A' },
  };
  return colors[themeId]?.[color] || '#000';
}
