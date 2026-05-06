'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Check, ChevronRight, ChevronLeft, Phone, MessageCircle } from 'lucide-react';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

const TIMES = ['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30'];

export function Booking() {
  const t = useTranslations('home.booking');
  const tb = useTranslations('booking');
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ service: '', doctor: '', date: '', time: '', name: '', phone: '', email: '', notes: '' });
  const [done, setDone] = useState(false);

  const steps = [tb('step1'), tb('step2'), tb('step3'), tb('step4')];

  const updateForm = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submitToWhatsApp = () => {
    const msg = encodeURIComponent(`Hello! I'd like to book an appointment.\nService: ${form.service}\nDoctor: ${form.doctor}\nDate: ${form.date} at ${form.time}\nName: ${form.name}\nPhone: ${form.phone}`);
    window.open(`https://wa.me/${clinic.whatsapp}?text=${msg}`, '_blank');
    setDone(true);
  };

  return (
    <section id="booking" className="py-24 lg:py-32" style={{ background: 'var(--color-surface-alt)' }}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">{t('label')}</span>
          <h2 className="text-4xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {t('heading')} <span style={{ color: 'var(--color-primary)' }}>{t('headingAccent')}</span>
          </h2>
          <p className="text-[var(--color-text-muted)]">{t('subheading')}</p>
        </div>

        {done ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center bg-[var(--color-surface)] p-10 rounded-3xl">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4" style={{ background: 'var(--color-primary)' }}><Check size={28} className="text-white" /></div>
            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{tb('successTitle')}</h3>
            <p className="text-[var(--color-text-muted)] mb-6">{tb('successMessage')}</p>
            <button onClick={() => { setStep(0); setDone(false); setForm({ service:'',doctor:'',date:'',time:'',name:'',phone:'',email:'',notes:'' }); }}
              className="px-6 py-3 text-white font-medium transition-opacity hover:opacity-90" style={{ background: 'var(--color-primary)', borderRadius: 'var(--radius-btn)' }}>
              Book Another
            </button>
          </motion.div>
        ) : (
          <div className="bg-[var(--color-surface)] p-8 rounded-3xl shadow-xl">
            {/* Progress */}
            <div className="flex items-center justify-between mb-8">
              {steps.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i <= step ? 'text-white' : 'text-[var(--color-text-muted)] bg-[var(--color-surface-alt)]'}`}
                    style={i <= step ? { background: 'var(--color-primary)' } : {}}>
                    {i < step ? <Check size={14} /> : i + 1}
                  </div>
                  {i < steps.length - 1 && <div className={`flex-1 h-0.5 w-8 sm:w-12 transition-all ${i < step ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'}`} />}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
                {step === 0 && (
                  <div>
                    <h4 className="font-semibold text-[var(--color-text)] mb-4">{tb('selectService')}</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {clinic.services.map(s => (
                        <button key={s.id} onClick={() => updateForm('service', s.name)}
                          className={`p-3 rounded-xl border-2 text-start transition-all ${form.service === s.name ? 'border-[var(--color-primary)] bg-[var(--color-surface-alt)]' : 'border-[var(--color-border)] hover:border-[var(--color-primary)]/50'}`}>
                          <span className="text-xl">{s.icon}</span>
                          <p className="text-sm font-medium text-[var(--color-text)] mt-1">{s.name}</p>
                          <p className="text-xs text-[var(--color-text-muted)]">{s.duration}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {step === 1 && (
                  <div>
                    <h4 className="font-semibold text-[var(--color-text)] mb-4">{tb('selectDoctor')}</h4>
                    <div className="grid gap-3">
                      {clinic.doctors.map(d => (
                        <button key={d.id} onClick={() => updateForm('doctor', d.name)}
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 text-start transition-all ${form.doctor === d.name ? 'border-[var(--color-primary)] bg-[var(--color-surface-alt)]' : 'border-[var(--color-border)] hover:border-[var(--color-primary)]/50'}`}>
                          <img src={d.photo} alt={d.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                          <div>
                            <p className="font-medium text-[var(--color-text)]">{d.name}</p>
                            <p className="text-xs text-[var(--color-text-muted)]">{d.specialty}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div>
                    <h4 className="font-semibold text-[var(--color-text)] mb-4">{tb('selectDate')}</h4>
                    <input type="date" value={form.date} onChange={e => updateForm('date', e.target.value)} min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[var(--color-text)] mb-4 outline-none focus:border-[var(--color-primary)]" />
                    <h4 className="font-semibold text-[var(--color-text)] mb-3">{tb('selectTime')}</h4>
                    <div className="grid grid-cols-4 gap-2">
                      {TIMES.map(time => (
                        <button key={time} onClick={() => updateForm('time', time)}
                          className={`py-2 text-sm rounded-lg border transition-all ${form.time === time ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white' : 'border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'}`}>
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {step === 3 && (
                  <div className="space-y-4">
                    <h4 className="font-semibold text-[var(--color-text)] mb-4">{tb('step4')}</h4>
                    {[
                      { key: 'name', label: tb('yourName'), type: 'text' },
                      { key: 'phone', label: tb('yourPhone'), type: 'tel' },
                      { key: 'email', label: tb('yourEmail'), type: 'email' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">{f.label}</label>
                        <input type={f.type} value={form[f.key as keyof typeof form]} onChange={e => updateForm(f.key, e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] transition-colors text-sm" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">{tb('notes')}</label>
                      <textarea value={form.notes} onChange={e => updateForm('notes', e.target.value)} rows={3} placeholder={tb('notesPlaceholder')}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] transition-colors text-sm resize-none" />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-3 mt-8">
              {step > 0 && (
                <button onClick={() => setStep(s => s - 1)} className="flex items-center gap-2 px-5 py-3 text-sm font-medium text-[var(--color-text)] bg-[var(--color-surface-alt)] rounded-full hover:bg-[var(--color-border)] transition-colors">
                  <ChevronLeft size={16} /> {tb('back')}
                </button>
              )}
              <div className="flex-1" />
              {step < 3 ? (
                <button onClick={() => setStep(s => s + 1)} className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: 'var(--gradient-btn, var(--color-primary))', borderRadius: 'var(--radius-btn)' }}>
                  {tb('next')} <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={submitToWhatsApp} className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 bg-green-600 rounded-full">
                  <MessageCircle size={16} /> {tb('whatsappConfirm')}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
