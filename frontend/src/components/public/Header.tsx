'use client';

import { motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getPublicApiUrl } from '@/lib/api';
import {
  SUPPORTED_LANGS,
  type SectionItem,
  type SupportedLang,
} from '@/lib/types';

interface HeaderProps {
  lang: SupportedLang;
  siteName: string;
  sections: SectionItem[];
  hasCv: boolean;
  downloadCvLabel: string;
}

export function Header({
  lang,
  siteName,
  sections,
  hasCv,
  downloadCvLabel,
}: HeaderProps) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeKey, setActiveKey] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNavSections = sections.filter((s) => s.isVisible);
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;

  useEffect(() => {
    const current =
      document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light'
        : 'dark';
    setTheme(current);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const ids = visibleNavSections.map((s) => s.key);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveKey(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHome, visibleNavSections]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    if (next === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // ignore
    }
  }

  function langHref(targetLang: SupportedLang) {
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length === 0) return `/${targetLang}`;
    segments[0] = targetLang;
    return `/${segments.join('/')}`;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-color)] bg-[var(--bg-primary)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo (never links to /admin) */}
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2.5 font-heading font-bold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary)] font-mono text-sm font-bold text-white shadow-[0_0_20px_var(--accent-glow)]">
            {siteName.slice(0, 1).toUpperCase()}
          </span>
          <span className="text-base sm:text-lg">{siteName}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {visibleNavSections.map((sec) => {
            const href = isHome ? `#${sec.key}` : `/${lang}#${sec.key}`;
            const active = isHome && activeKey === sec.key;
            return (
              <Link
                key={sec.key}
                href={href}
                className={`relative px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[var(--accent-bright)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {sec.navLabel}
                {active && (
                  <motion.span
                    layoutId="active-nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent-bright)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="flex items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] p-0.5 text-xs font-mono">
            {SUPPORTED_LANGS.map((l) => (
              <Link
                key={l}
                href={langHref(l)}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                  l === lang
                    ? 'bg-[var(--accent-primary)] text-white font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {l}
              </Link>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-bright)] transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Optional CV Download */}
          {hasCv && (
            <a
              href={`${getPublicApiUrl()}/public/cv/${lang}/download`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-bright)] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              {downloadCvLabel}
            </a>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-4 space-y-2">
          {visibleNavSections.map((sec) => (
            <Link
              key={sec.key}
              href={isHome ? `#${sec.key}` : `/${lang}#${sec.key}`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
            >
              {sec.navLabel}
            </Link>
          ))}
          {hasCv && (
            <a
              href={`${getPublicApiUrl()}/public/cv/${lang}/download`}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              {downloadCvLabel}
            </a>
          )}
        </div>
      )}
    </header>
  );
}
