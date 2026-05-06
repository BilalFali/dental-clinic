'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { clinics } from '@/lib/demo-data/clinics';
import { Link } from '@/i18n/navigation';
import { Check, Clock, Phone } from 'lucide-react';

const CATEGORY_COLORS: Record<string, string> = {
  preventive: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  cosmetic: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  restorative: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  orthodontics: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  emergency: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  pediatric: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
};

const CATEGORIES = ['all', 'preventive', 'cosmetic', 'restorative', 'orthodontics', 'emergency', 'pediatric'];

export function Pricing() {
  const t = useTranslations('pricing');
  const [clinic, setClinic] = useState(clinics[0]);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const saved = localStorage.getItem('demo-clinic');
    if (saved) {
      const found = clinics.find(c => c.id === saved);
      if (found) setClinic(found);
    }
  }, []);

  const filtered = activeCategory === 'all'
    ? clinic.services
    : clinic.services.filter(s => s.category === activeCategory);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t('pageTitle')}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">{t('pageTitle')}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('pageDesc')}</p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {cat === 'all' ? 'All Services' : cat}
            </button>
          ))}
        </div>

        {/* Service Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filtered.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-3xl mb-3 block">{service.icon}</span>
                  <h3 className="font-bold font-heading text-lg text-foreground leading-tight">{service.name}</h3>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize shrink-0 ml-2 ${CATEGORY_COLORS[service.category] ?? 'bg-muted text-muted-foreground'}`}>
                  {service.category}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.shortDesc}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                  <Clock size={14} />
                  <span>{service.duration}</span>
                </div>
                <span className="text-lg font-bold text-primary">{service.price}</span>
              </div>
              <Link
                href="/booking"
                className="mt-4 w-full block text-center bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground font-semibold text-sm py-2.5 rounded-xl transition-all"
              >
                Book Now
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Insurance / Payment note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center"
        >
          <h3 className="text-xl font-bold font-heading mb-3 text-foreground">Payment & Insurance</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            We accept all major credit cards, cash, and offer 0% interest payment plans for treatments over €500. We work with most major insurance providers.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {['Insurance Accepted', 'Payment Plans', '0% Finance', 'All Cards'].map(item => (
              <span key={item} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Check size={16} className="text-primary" />
                {item}
              </span>
            ))}
          </div>
          <a
            href={`tel:${clinic.phone}`}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Phone size={16} />
            Call for a Free Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
