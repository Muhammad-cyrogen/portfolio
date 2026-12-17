'use client';

import { RotateCcw, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';

const PRESETS = [
  {
    id: 'emerald-obsidian',
    name: 'Emerald Obsidian (Default)',
    dark: { '--bg-primary': '#090D0C', '--accent-primary': '#10B981', '--accent-bright': '#34D399' },
    light: { '--bg-primary': '#F4F8F7', '--accent-primary': '#006C49', '--accent-bright': '#10B981' },
  },
  {
    id: 'ocean-sapphire',
    name: 'Ocean Sapphire',
    dark: { '--bg-primary': '#070B12', '--accent-primary': '#2563EB', '--accent-bright': '#60A5FA' },
    light: { '--bg-primary': '#F4F7FB', '--accent-primary': '#1D4ED8', '--accent-bright': '#3B82F6' },
  },
  {
    id: 'amber-carbon',
    name: 'Amber Carbon',
    dark: { '--bg-primary': '#0D0B09', '--accent-primary': '#D97706', '--accent-bright': '#FBBF24' },
    light: { '--bg-primary': '#FAF8F5', '--accent-primary': '#B45309', '--accent-bright': '#F59E0B' },
  },
  {
    id: 'violet-midnight',
    name: 'Violet Midnight',
    dark: { '--bg-primary': '#0B0912', '--accent-primary': '#7C3AED', '--accent-bright': '#A78BFA' },
    light: { '--bg-primary': '#F7F5FC', '--accent-primary': '#6D28D9', '--accent-bright': '#8B5CF6' },
  },
];

export default function AdminThemePage() {
  const [activePreset, setActivePreset] = useState('emerald-obsidian');
  const [darkTokens, setDarkTokens] = useState<Record<string, string>>({});
  const [lightTokens, setLightTokens] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState('');

  useEffect(() => {
    adminFetch<{ activePreset: string; darkTokens: Record<string, string>; lightTokens: Record<string, string> }>('/admin/theme')
      .then((t) => {
        if (!t) return;
        setActivePreset(t.activePreset);
        setDarkTokens(t.darkTokens || {});
        setLightTokens(t.lightTokens || {});
      })
      .catch(() => undefined);
  }, []);

  function applyPreset(preset: (typeof PRESETS)[number]) {
    setActivePreset(preset.id);
    setDarkTokens({ ...darkTokens, ...preset.dark });
    setLightTokens({ ...lightTokens, ...preset.light });
  }

  async function save() {
    await adminFetch('/admin/theme', {
      method: 'PATCH',
      body: JSON.stringify({ activePreset, darkTokens, lightTokens }),
    });
    setMsg('Theme tokenlari saqlandi va saytda yangilandi!');
  }

  async function reset() {
    const res = await adminFetch<{ activePreset: string; darkTokens: Record<string, string>; lightTokens: Record<string, string> }>('/admin/theme/reset', {
      method: 'POST',
    });
    setActivePreset(res.activePreset);
    setDarkTokens(res.darkTokens);
    setLightTokens(res.lightTokens);
    setMsg('Default (Emerald Obsidian) ranglariga qaytarildi!');
  }

  const editableKeys = ['--bg-primary', '--accent-primary', '--accent-bright', '--text-primary'];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-2xl font-bold">Dizayn & Theme (CSS Variables)</h1>
        <div className="flex gap-2">
          <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] px-4 py-2 text-xs font-semibold">
            <RotateCcw className="h-3.5 w-3.5" /> Default‘ga qaytarish
          </button>
          <button type="button" onClick={save} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white">
            <Save className="h-4 w-4" /> Saqlash
          </button>
        </div>
      </div>

      {msg && (
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--accent-bright)]">
          {msg}
        </div>
      )}

      {/* Presets */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p)}
            className={`rounded-2xl border p-4 text-left transition-all ${
              activePreset === p.id
                ? 'border-[var(--accent-bright)] bg-[var(--accent-primary)]/10'
                : 'border-[var(--border-color)] bg-[var(--bg-card)]'
            }`}
          >
            <div className="flex gap-1.5 mb-2">
              <span className="h-5 w-5 rounded-full border border-white/20" style={{ background: p.dark['--bg-primary'] }} />
              <span className="h-5 w-5 rounded-full" style={{ background: p.dark['--accent-primary'] }} />
              <span className="h-5 w-5 rounded-full" style={{ background: p.dark['--accent-bright'] }} />
            </div>
            <div className="text-xs font-semibold">{p.name}</div>
          </button>
        ))}
      </div>

      {/* Token Pickers */}
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { title: 'Dark Theme Tokenlari', state: darkTokens, setter: setDarkTokens },
          { title: 'Light Theme Tokenlari', state: lightTokens, setter: setLightTokens },
        ].map((group) => (
          <div key={group.title} className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
            <h2 className="font-heading text-sm font-bold">{group.title}</h2>
            {editableKeys.map((key) => (
              <div key={key} className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[var(--text-secondary)]">{key}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={group.state[key]?.startsWith('#') ? group.state[key] : '#10b981'}
                    onChange={(e) => group.setter({ ...group.state, [key]: e.target.value })}
                    className="h-8 w-10 cursor-pointer rounded border border-[var(--border-color)] bg-transparent"
                  />
                  <input
                    value={group.state[key] || ''}
                    onChange={(e) => group.setter({ ...group.state, [key]: e.target.value })}
                    className="w-28 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
