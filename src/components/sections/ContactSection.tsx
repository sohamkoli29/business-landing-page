'use client';

// src/components/sections/ContactSection.tsx — Dark redesign
// Dark form fields, brand glow CTA block (Gcore-style bottom section)
// Full-width dark bg with dramatic radial brand glow underneath text

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Phone, Mail, CheckCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { BlurIn } from '@/components/react-bits/BlurIn';
import { submitContactForm, type ContactFormData } from '@/hooks/useContactForm';
import { cn } from '@/lib/utils';
import type { SiteConfig } from '@/config/types';

interface ContactSectionProps { config: SiteConfig; variant: string }

interface FormErrors { name?: string; email?: string; phone?: string; message?: string }

function validate(data: ContactFormData): FormErrors {
  const e: FormErrors = {};
  if (!data.name.trim()) e.name = 'Name is required.';
  if (!data.email.trim()) e.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Valid email required.';
  if (data.phone && !/^[\d\s\+\-\(\)]{7,15}$/.test(data.phone)) e.phone = 'Valid phone required.';
  if (!data.message.trim()) e.message = 'Message is required.';
  else if (data.message.trim().length < 10) e.message = 'At least 10 characters.';
  return e;
}
const isValid = (e: FormErrors) => Object.keys(e).length === 0;

export function ContactSection({ config, variant }: ContactSectionProps) {
  const empty: ContactFormData = { name: '', email: '', phone: '', message: '' };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (touched[name as keyof ContactFormData]) setErrors(validate(next));
  }, [form, touched]);

  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    setErrors(validate(form));
  }, [form]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    const errs = validate(form);
    setErrors(errs);
    if (!isValid(errs)) return;
    setStatus('submitting');
    const result = await submitContactForm(form, { variant, siteName: config.name, contactEmail: config.contactEmail });
    if (result.ok) {
      setStatus('success');
      setForm(empty);
      setTouched({});
      toast.success('Message sent!', { description: result.message });
    } else {
      setStatus('idle');
      toast.error('Could not send message', { description: result.message });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, variant, config]);

  const canSubmit = isValid(validate(form)) && status !== 'submitting';

  return (
    <section id="contact" className="overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* ── Form area ─────────────────────────────────────────────────────── */}
      <div className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionWrapper className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-xs border"
            style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>
            <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--brand-primary)' }} />
            Get in Touch
          </div>
          <BlurIn as="h2" className="font-display font-bold text-4xl md:text-5xl text-white" duration={0.75}>
            {config.contact.heading}
          </BlurIn>
        </SectionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <SectionWrapper className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <SuccessState key="success" onReset={() => setStatus('idle')} />
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} noValidate className="space-y-4"
                  exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                  <input type="checkbox" name="botcheck" className="hidden" aria-hidden="true" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <DarkField id="name" name="name" label="Full Name" value={form.name} error={touched.name ? errors.name : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="name" />
                    <DarkField id="email" name="email" label="Email Address" type="email" value={form.email} error={touched.email ? errors.email : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="email" />
                  </div>
                  <DarkField id="phone" name="phone" label="Phone (optional)" type="tel" value={form.phone} error={touched.phone ? errors.phone : undefined} onChange={handleChange} onBlur={handleBlur} />
                  <DarkField id="message" name="message" label="Your Message" value={form.message} error={touched.message ? errors.message : undefined} onChange={handleChange} onBlur={handleBlur} isTextarea rows={5} />

                  <motion.button type="submit" disabled={!canSubmit}
                    whileHover={canSubmit ? { scale: 1.02 } : {}}
                    whileTap={canSubmit ? { scale: 0.98 } : {}}
                    className={cn('w-full flex items-center justify-center gap-2.5 py-3.5 px-8 rounded-full font-semibold text-sm text-white transition-all',
                      canSubmit ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed')}
                    style={{ backgroundColor: 'var(--brand-primary)' }}>
                    {status === 'submitting' ? <><Loader2 size={16} className="animate-spin" />Sending…</> : <><Send size={15} />Send Message</>}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </SectionWrapper>

          <SectionWrapper delay={0.15} className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold text-lg text-white mb-1">Contact Information</h3>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Available 7 days a week.</p>
              </div>
              <div className="space-y-5">
                {[
                  { icon: <MapPin size={16} />, label: 'Address', val: config.contact.address },
                  { icon: <Phone size={16} />, label: 'Phone', val: config.contact.phone, href: `tel:${config.contact.phone}` },
                  { icon: <Mail size={16} />, label: 'Email', val: config.contact.email, href: `mailto:${config.contact.email}` },
                ].map(({ icon, label, val, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: 'var(--brand-primary)' }}>
                      {icon}
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider mb-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>{label}</p>
                      {href ? <a href={href} className="text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.6)' }}>{val}</a>
                        : <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{val}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionWrapper>
        </div>
      </div>

      {/* ── Gcore-style CTA glow block ─────────────────────────────────────── */}
      <div className="relative py-24 text-center overflow-hidden"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        {/* Large radial glow */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 100%, color-mix(in srgb, var(--brand-primary) 30%, transparent) 0%, transparent 70%)`,
        }} />
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <p className="font-display font-bold text-3xl md:text-4xl text-white mb-4 leading-tight">
            Ready to get started?
          </p>
          <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.45)' }}>
            {config.tagline}
          </p>
          <motion.a href={`#contact`}
            onClick={(e) => { e.preventDefault(); const l = (window as unknown as { lenis?: { scrollTo: (t: string) => void } }).lenis; l?.scrollTo('#contact'); }}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-white"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}>
            Talk to us
          </motion.a>
        </div>
      </div>
    </section>
  );
}

interface DarkFieldProps {
  id: string; name: string; label: string; type?: string; value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  isTextarea?: boolean; rows?: number; autoComplete?: string;
}

function DarkField({ id, name, label, type = 'text', value, error, onChange, onBlur, isTextarea, rows = 4, autoComplete }: DarkFieldProps) {
  const [focused, setFocused] = useState(false);
  const isFloated = value.length > 0 || focused;

  const baseClass = cn(
    'w-full rounded-xl px-4 pt-6 pb-2 text-sm text-white outline-none transition-all duration-200 placeholder-transparent resize-none',
    'border',
    error
      ? 'border-red-500/50 bg-red-950/20'
      : focused
        ? 'border-[var(--brand-primary)] bg-white/[0.04]'
        : 'border-white/[0.08] bg-white/[0.03] hover:border-white/[0.14] hover:bg-white/[0.05]'
  );

  return (
    <div className="relative">
      {isTextarea
        ? <textarea id={id} name={name} rows={rows} value={value} onChange={onChange} placeholder={label}
            onFocus={() => setFocused(true)} onBlur={(e) => { setFocused(false); onBlur(e); }}
            className={baseClass} />
        : <input id={id} name={name} type={type} value={value} onChange={onChange} placeholder={label}
            onFocus={() => setFocused(true)} onBlur={(e) => { setFocused(false); onBlur(e); }}
            autoComplete={autoComplete} className={baseClass} />
      }
      <label htmlFor={id}
        className="pointer-events-none absolute left-4 transition-all duration-200"
        style={{
          top: isFloated ? '0.5rem' : isTextarea ? '1rem' : '50%',
          transform: isFloated || isTextarea ? 'none' : 'translateY(-50%)',
          fontSize: isFloated ? '0.7rem' : '0.875rem',
          color: error ? 'rgb(248,113,113)' : focused ? 'var(--brand-primary)' : 'rgba(255,255,255,0.3)',
          fontWeight: isFloated ? 500 : 400,
        }}>
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="mt-1 text-xs pl-1" style={{ color: 'rgb(248,113,113)' }}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center py-16 gap-5">
      <div className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <CheckCircle size={28} style={{ color: 'var(--brand-primary)' }} />
      </div>
      <h3 className="font-display font-bold text-2xl text-white">Message Sent!</h3>
      <p className="text-sm max-w-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
        Thank you for reaching out. We&apos;ll get back to you within 24 hours.
      </p>
      <button onClick={onReset} className="text-sm underline underline-offset-4 transition-opacity hover:opacity-70"
        style={{ color: 'var(--brand-primary)' }}>
        Send another message
      </button>
    </motion.div>
  );
}