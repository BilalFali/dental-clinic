'use client';
import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export function Stats() {
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const items = [
    { value: clinic.stats.patients, suffix: '+', label: 'Happy Patients' },
    { value: Math.round(clinic.stats.rating * 10), suffix: '/50', label: 'Satisfaction Score', display: clinic.stats.rating + '★' },
    { value: clinic.stats.reviewsCount, suffix: '+', label: 'Google Reviews' },
    { value: clinic.stats.yearsInBusiness, suffix: '+', label: 'Years of Excellence' },
  ];
  return (
    <section className="py-16 bg-[var(--color-surface-alt)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }}>
                {item.display ?? <Counter target={item.value} suffix={item.suffix} />}
              </div>
              <p className="text-sm text-[var(--color-text-muted)]">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
