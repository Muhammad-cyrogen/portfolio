'use client';

import { Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LangTabs } from '@/components/admin/LangTabs';
import { MediaPicker } from '@/components/admin/MediaPicker';
import {
  adminFetch,
  ensureLangMap,
  type MultilingualMap,
} from '@/lib/admin-api';

export default function AdminHeroAboutPage() {
  const [badge, setBadge] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [title, setTitle] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [subtitle, setSubtitle] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [ctaPrimary, setCtaPrimary] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [ctaSecondary, setCtaSecondary] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [codeCard, setCodeCard] = useState({
    filename: 'portfolio.config.js',
    name: 'Muhammadyusuf',
    role: 'Frontend Developer',
    stack: 'React, Next.js, NestJS, Figma',
    focus: 'Digital Solutions',
  });
  const [stats, setStats] = useState<Array<{ value: string; label: MultilingualMap }>>([]);

  const [aboutTitle, setAboutTitle] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [aboutBio, setAboutBio] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [avatarUrl, setAvatarUrl] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    Promise.all([
      adminFetch<Record<string, unknown>>('/admin/hero'),
      adminFetch<Record<string, unknown>>('/admin/about'),
    ])
      .then(([h, a]) => {
        if (h) {
          setBadge(ensureLangMap(h.badge));
          setTitle(ensureLangMap(h.title));
          setSubtitle(ensureLangMap(h.subtitle));
          setCtaPrimary(ensureLangMap(h.ctaPrimary));
          setCtaSecondary(ensureLangMap(h.ctaSecondary));
          if (h.codeCard && typeof h.codeCard === 'object') {
            const c = h.codeCard as Record<string, unknown>;
            setCodeCard({
              filename: String(c.filename || 'portfolio.config.js'),
              name: String(c.name || ''),
              role: String(c.role || ''),
              stack: Array.isArray(c.stack) ? c.stack.join(', ') : '',
              focus: String(c.focus || ''),
            });
          }
          if (Array.isArray(h.stats)) {
            setStats(
              h.stats.map((s: Record<string, unknown>) => ({
                value: String(s.value || ''),
                label: ensureLangMap(s.label),
              })),
            );
          }
        }
        if (a) {
          setAboutTitle(ensureLangMap(a.title));
          setAboutBio(ensureLangMap(a.bio));
          setAvatarUrl(String(a.avatarUrl || ''));
        }
      })
      .catch(() => undefined);
  }, []);

  async function saveAll() {
    setSavedMsg('');
    await Promise.all([
      adminFetch('/admin/hero', {
        method: 'PATCH',
        body: JSON.stringify({
          badge,
          title,
          subtitle,
          ctaPrimary,
          ctaSecondary,
          codeCard: {
            ...codeCard,
            stack: codeCard.stack
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
          },
          stats,
        }),
      }),
      adminFetch('/admin/about', {
        method: 'PATCH',
        body: JSON.stringify({
          title: aboutTitle,
          bio: aboutBio,
          avatarUrl: avatarUrl || null,
        }),
      }),
    ]);
    setSavedMsg('Saqlandi va sayt yangilandi!');
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Hero & Men haqimda</h1>
        <button
          type="button"
          onClick={saveAll}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-bright)]"
        >
          <Save className="h-4 w-4" />
          Saqlash
        </button>
      </div>

      {savedMsg && (
        <div className="rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-4 py-2.5 text-sm text-[var(--accent-bright)]">
          {savedMsg}
        </div>
      )}

      {/* Hero Section */}
      <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
        <h2 className="font-heading text-base font-bold">Hero bo‘limi</h2>
        <LangTabs label="Rol Badge" value={badge} onChange={setBadge} />
        <LangTabs label="Asosiy sarlavha (H1)" value={title} onChange={setTitle} />
        <LangTabs label="Qisqa tavsif" value={subtitle} onChange={setSubtitle} multiline />
        <div className="grid gap-4 sm:grid-cols-2">
          <LangTabs label="Asosiy tugma (CTA 1)" value={ctaPrimary} onChange={setCtaPrimary} />
          <LangTabs label="Ikkinchi tugma (CTA 2)" value={ctaSecondary} onChange={setCtaSecondary} />
        </div>

        {/* Code Card */}
        <div className="border-t border-[var(--border-color)] pt-4 space-y-3">
          <h3 className="text-xs font-mono uppercase text-[var(--accent-bright)]">
            Kod kartasi (portfolio.config.js)
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input value={codeCard.name} onChange={(e) => setCodeCard({ ...codeCard, name: e.target.value })} placeholder="Name" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input value={codeCard.role} onChange={(e) => setCodeCard({ ...codeCard, role: e.target.value })} placeholder="Role" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input value={codeCard.stack} onChange={(e) => setCodeCard({ ...codeCard, stack: e.target.value })} placeholder="Stack (vergul bilan)" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input value={codeCard.focus} onChange={(e) => setCodeCard({ ...codeCard, focus: e.target.value })} placeholder="Focus" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-[var(--border-color)] pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono uppercase text-[var(--accent-bright)]">
              Statistika kartalari
            </h3>
            <button
              type="button"
              onClick={() =>
                setStats([...stats, { value: '10+', label: { uz: '', ru: '', en: '' } }])
              }
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-2.5 py-1 text-xs text-[var(--accent-bright)]"
            >
              <Plus className="h-3.5 w-3.5" /> Qo‘shish
            </button>
          </div>
          {stats.map((st, idx) => (
            <div key={idx} className="grid gap-3 rounded-xl border border-[var(--border-color)] p-3 sm:grid-cols-12 items-end">
              <div className="sm:col-span-3">
                <label className="text-xs text-[var(--text-secondary)]">Qiymat</label>
                <input
                  value={st.value}
                  onChange={(e) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setStats(next);
                  }}
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-8">
                <LangTabs
                  label="Nomi"
                  value={st.label}
                  onChange={(lbl) => {
                    const next = [...stats];
                    next[idx] = { ...next[idx], label: lbl };
                    setStats(next);
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => setStats(stats.filter((_, i) => i !== idx))}
                className="sm:col-span-1 rounded-xl border border-red-500/30 p-2.5 text-red-400"
              >
                <Trash2 className="h-4 w-4 mx-auto" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
        <h2 className="font-heading text-base font-bold">
          Men haqimda (Bo‘limlar sahifasidan yoqish/o‘chirish mumkin)
        </h2>
        <LangTabs label="Sarlavha" value={aboutTitle} onChange={setAboutTitle} />
        <LangTabs label="Bio matni" value={aboutBio} onChange={setAboutBio} multiline rows={4} />
        <MediaPicker label="Profil rasmi" value={avatarUrl} onChange={setAvatarUrl} />
      </div>
    </div>
  );
}
