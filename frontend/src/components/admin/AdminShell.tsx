'use client';

import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Briefcase,
  Cpu,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  LayoutList,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Moon,
  Palette,
  Settings,
  Sparkles,
  Sun,
  UserCircle,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { adminFetch } from '@/lib/admin-api';
import { AdminFeedbackProvider } from './ToastConfirm';

const NAV_ITEMS = [
  { href: '/admin', uz: 'Dashboard', en: 'Dashboard', icon: BarChart3 },
  { href: '/admin/hero-about', uz: 'Hero & Men haqimda', en: 'Hero & About', icon: UserCircle },
  { href: '/admin/projects', uz: 'Loyihalar', en: 'Projects', icon: FolderKanban },
  { href: '/admin/services', uz: 'Xizmatlar', en: 'Services', icon: Sparkles },
  { href: '/admin/experience', uz: 'Ish tajribasi', en: 'Experience', icon: Briefcase },
  { href: '/admin/skills', uz: 'Texnologiyalar', en: 'Skills', icon: Cpu },
  { href: '/admin/testimonials', uz: 'Mijozlar fikri', en: 'Testimonials', icon: MessageSquareQuote },
  { href: '/admin/blog', uz: 'Blog / Maqolalar', en: 'Blog', icon: BookOpen },
  { href: '/admin/cv', uz: 'CV / Rezyume', en: 'CV / Resume', icon: FileText },
  { href: '/admin/messages', uz: 'Xabarlar (Inbox)', en: 'Messages', icon: Mail },
  { href: '/admin/media', uz: 'Media Kutubxona', en: 'Media Library', icon: ImageIcon },
  { href: '/admin/sections', uz: "Bo'limlar", en: 'Sections', icon: LayoutList },
  { href: '/admin/theme', uz: 'Dizayn & Theme', en: 'Theme & Colors', icon: Palette },
  { href: '/admin/settings', uz: 'Sozlamalar', en: 'Settings', icon: Settings },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [uiLang, setUiLang] = useState<'uz' | 'en'>('uz');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light'
        : 'dark';
    setTheme(current);

    adminFetch<{ authenticated: boolean; mustChangePassword: boolean }>('/auth/me')
      .then((res) => {
        setMustChangePassword(res.mustChangePassword);
        setChecking(false);
      })
      .catch(() => {
        router.replace('/admin/login');
      });
  }, [router]);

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

  async function handleLogout() {
    await adminFetch('/auth/logout', { method: 'POST' }).catch(() => undefined);
    router.replace('/admin/login');
  }

  if (checking) {
    return (
      <div className="flex min-h-screen bg-[var(--bg-primary)]">
        <div className="hidden lg:block w-64 border-r border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 space-y-4">
          <div className="h-9 w-36 rounded-xl bg-[var(--bg-elevated)] animate-pulse" />
          <div className="space-y-2 pt-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-9 w-full rounded-xl bg-[var(--bg-elevated)]/70 animate-pulse" />
            ))}
          </div>
        </div>
        <div className="flex-1 p-8 space-y-6">
          <div className="h-8 w-56 rounded-xl bg-[var(--bg-elevated)] animate-pulse" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--border-color)] px-5 py-4">
        <Link
          href="/uz"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-mono text-xs font-bold text-white group-hover:bg-[var(--accent-bright)] transition-colors">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <div className="font-heading text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-bright)] transition-colors">
              Portfolio CMS
            </div>
            <div className="font-mono text-[10px] text-[var(--accent-bright)]">
              Admin Panel
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden text-[var(--text-secondary)]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[var(--accent-primary)]/15 text-[var(--accent-bright)] border border-[var(--border-strong)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{uiLang === 'uz' ? item.uz : item.en}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--border-color)] p-3 space-y-2">
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => setUiLang((l) => (l === 'uz' ? 'en' : 'uz'))}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
          >
            {uiLang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/uz"
            target="_blank"
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--accent-bright)]"
          >
            Sayt ↗
          </Link>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/20"
        >
          <LogOut className="h-3.5 w-3.5" />
          {uiLang === 'uz' ? 'Chiqish' : 'Logout'}
        </button>
      </div>
    </div>
  );

  return (
    <AdminFeedbackProvider>
      <div className="flex min-h-screen bg-[var(--bg-primary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[var(--border-color)] bg-[var(--bg-secondary)]">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 bg-[var(--bg-secondary)] border-r border-[var(--border-color)]">
            {sidebarContent}
          </div>
          <div
            className="flex-1 bg-black/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/80 px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="rounded-lg border border-[var(--border-color)] p-2 text-[var(--text-primary)]"
          >
            <Menu className="h-4 w-4" />
          </button>
          <Link href="/uz" className="font-heading text-sm font-bold hover:text-[var(--accent-bright)] transition-colors">
            Portfolio CMS
          </Link>
          <span className="w-8" />
        </header>

        {mustChangePassword && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/40 bg-amber-500/15 px-5 py-3 text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Siz vaqtinchalik <b>admin</b> paroli bilan kirdingiz! Xavfsizlik
                uchun hoziroq yangi parol o‘rnating.
              </span>
            </div>
            <Link
              href="/admin/settings"
              className="rounded-lg bg-amber-400 px-3 py-1 font-semibold text-black hover:bg-amber-300"
            >
              Parolni o‘zgartirish
            </Link>
          </div>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
    </AdminFeedbackProvider>
  );
}
