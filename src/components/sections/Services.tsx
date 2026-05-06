'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { clinics } from '@/lib/demo-data/clinics';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Sparkles, Activity, Search, Shield, LayoutGrid, List } from 'lucide-react';

export function Services() {
  const t = useTranslations('Services');
  const [clinic, setClinic] = useState(clinics[0]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  useEffect(() => {
    const saved = localStorage.getItem('demo-clinic');
    if (saved) {
      const found = clinics.find(c => c.id === saved);
      if (found) setClinic(found);
    }
  }, []);

  const icons: Record<string, any> = {
    sparkles: Sparkles,
    tooth: Activity,
    search: Search,
    shield: Shield,
  };

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">{t('title')}</h2>
            <p className="text-lg text-muted-foreground">{t('subtitle')}</p>
          </motion.div>

          <div className="flex items-center space-x-2 mt-6 md:mt-0 bg-background rounded-lg p-1 border border-border rtl:space-x-reverse">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-muted'}`}
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-muted'}`}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        <div className={viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
          : "flex flex-col space-y-4"
        }>
          {clinic.services.map((service, index) => {
            const Icon = icons[service.icon] || Activity;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-card rounded-2xl border border-border p-8 transition-all hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 ${
                  viewMode === 'list' ? 'flex flex-col sm:flex-row items-start sm:items-center gap-6' : ''
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mb-6 sm:mb-0">
                  <Icon size={28} />
                </div>
                <div className={viewMode === 'list' ? 'flex-1' : ''}>
                  <h3 className="text-xl font-bold font-heading mb-3">{service.name}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2">{service.shortDesc}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-accent">{service.price}</span>
                    <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary hover:bg-primary/10">
                      <Link href="/booking">Book</Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <Button size="lg" variant="outline" asChild className="rounded-full px-8">
            <Link href="/services">{t('view_all')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
