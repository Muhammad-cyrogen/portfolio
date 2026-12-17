'use client';

import { ArrowUp, CheckCircle2, Loader2, Send } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { getPublicApiUrl } from '@/lib/api';
import type { SectionItem, SocialLinkItem, SupportedLang } from '@/lib/types';
import { DynamicIcon, SpotlightCard } from './MotionPrimitives';
import { SectionHeader } from './ProjectsSection';

export function ContactSection({
  lang,
  section,
  socialLinks,
  sendLabel,
}: {
  lang: SupportedLang;
  section: SectionItem;
  socialLinks: SocialLinkItem[];
  sendLabel: string;
}) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const t = {
    name: lang === 'ru' ? 'Ваше имя' : lang === 'en' ? 'Your Name' : 'Ismingiz',
    contact:
      lang === 'ru'
        ? 'Email или Telegram (@username)'
        : lang === 'en'
          ? 'Email or Telegram (@username)'
          : 'Email yoki Telegram (@username)',
    subject:
      lang === 'ru'
        ? 'Тема / Тип услуги'
        : lang === 'en'
          ? 'Subject / Service Type'
          : 'Mavzu / Xizmat turi',
    message:
      lang === 'ru'
        ? 'Расскажите о вашем проекте...'
        : lang === 'en'
          ? 'Tell me about your project...'
          : 'Loyihangiz haqida qisqacha yozing...',
    success:
      lang === 'ru'
        ? 'Сообщение отправлено! Скоро свяжусь с вами.'
        : lang === 'en'
          ? 'Message sent! I will get back to you shortly.'
          : 'Xabaringiz yuborildi! Tez orada siz bilan bog‘lanaman.',
    error:
      lang === 'ru'
        ? 'Ошибка отправки. Попробуйте позже.'
        : lang === 'en'
          ? 'Failed to send message. Please try again.'
          : 'Yuborishda xatolik yuz berdi. Qayta urinib ko‘ring.',
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');
    setErrorMsg('');

    try {
      const res = await fetch(`${getPublicApiUrl()}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact, subject, message, website }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      setName('');
      setContact('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMsg(t.error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="relative py-16 sm:py-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeader section={section} />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-3 lg:col-span-5">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="block"
              >
                <SpotlightCard className="flex items-center gap-4 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-primary)]/10 text-[var(--accent-bright)]">
                    <DynamicIcon name={link.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {link.label}
                    </div>
                    <div className="truncate font-mono text-xs text-[var(--text-secondary)]">
                      {link.handle}
                    </div>
                  </div>
                </SpotlightCard>
              </a>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                      {t.name} *
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                      {t.contact} *
                    </label>
                    <input
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                    {t.subject}
                  </label>
                  <input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                    {t.message} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
                  />
                </div>

                {status === 'success' && (
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-4 py-3 text-sm text-[var(--accent-bright)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {t.success}
                  </div>
                )}

                {status === 'error' && (
                  <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_var(--accent-glow)] hover:bg-[var(--accent-bright)] disabled:opacity-60 transition-colors"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {sendLabel}
                </button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({
  lang,
  siteName,
  footerText,
  sections,
  socialLinks,
}: {
  lang: SupportedLang;
  siteName: string;
  footerText: string;
  sections: SectionItem[];
  socialLinks: SocialLinkItem[];
}) {
  const visibleSections = sections.filter((s) => s.isVisible);

  return (
    <footer className="mt-auto border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/60 py-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link
            href={`/${lang}`}
            className="flex items-center gap-2.5 font-heading font-bold text-[var(--text-primary)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-mono text-xs font-bold text-white">
              {siteName.slice(0, 1).toUpperCase()}
            </span>
            <span>{siteName}</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-5 text-xs text-[var(--text-secondary)]">
            {visibleSections.map((sec) => (
              <Link
                key={sec.key}
                href={`/${lang}#${sec.key}`}
                className="hover:text-[var(--accent-bright)] transition-colors"
              >
                {sec.navLabel}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors"
              >
                <DynamicIcon name={link.icon} className="h-4 w-4" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-bright)] transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-color)] pt-6 text-center text-xs text-[var(--text-muted)]">
          {footerText}
        </div>
      </div>
    </footer>
  );
}
