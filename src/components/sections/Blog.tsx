'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { clinics } from '@/lib/demo-data/clinics';
import { Clock, ArrowRight } from 'lucide-react';

const CATEGORY_LABELS: Record<string, string> = {
  tips: 'Oral Health Tips',
  treatments: 'Treatments',
  news: 'Clinic News',
  guides: 'Patient Guides',
};

const CATEGORY_COLORS: Record<string, string> = {
  tips: 'bg-green-100 text-green-700',
  treatments: 'bg-blue-100 text-blue-700',
  news: 'bg-purple-100 text-purple-700',
  guides: 'bg-orange-100 text-orange-700',
};

export function Blog() {
  const t = useTranslations('blog');
  const [clinic, setClinic] = useState(clinics[0]);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const saved = localStorage.getItem('demo-clinic');
    if (saved) {
      const found = clinics.find(c => c.id === saved);
      if (found) setClinic(found);
    }
  }, []);

  const posts = activeCategory === 'all'
    ? clinic.blogPosts
    : clinic.blogPosts.filter(p => p.category === activeCategory);

  const categories = ['all', ...Object.keys(CATEGORY_LABELS)];
  const [featured, ...rest] = posts;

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
            Our Blog
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">{t('pageTitle')}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('pageDesc')}</p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {cat === 'all' ? 'All Articles' : CATEGORY_LABELS[cat] ?? cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 group"
          >
            <div className="relative rounded-3xl overflow-hidden bg-card border border-border md:flex">
              <div className="relative md:w-1/2 h-64 md:h-auto">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-8 md:w-1/2 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${CATEGORY_COLORS[featured.category] ?? 'bg-muted text-muted-foreground'}`}>
                    {CATEGORY_LABELS[featured.category] ?? featured.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock size={12} />
                    {featured.readTime} {t('readTime')}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading mb-4 text-foreground leading-tight group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <time className="text-sm text-muted-foreground">
                    {new Date(featured.date).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                  <button className="flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
                    {t('readMore')} <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Remaining Posts Grid */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${CATEGORY_COLORS[post.category] ?? 'bg-muted text-muted-foreground'}`}>
                      {CATEGORY_LABELS[post.category] ?? post.category}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock size={11} />
                      {post.readTime} {t('readTime')}
                    </span>
                  </div>
                  <h3 className="font-bold font-heading text-foreground mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <time className="text-xs text-muted-foreground">
                      {new Date(post.date).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </time>
                    <button className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                      {t('readMore')} <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
