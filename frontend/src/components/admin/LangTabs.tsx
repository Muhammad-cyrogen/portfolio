'use client';

import { useState } from 'react';
import type { MultilingualMap } from '@/lib/admin-api';

const LANGS: Array<{ code: keyof MultilingualMap; label: string }> = [
  { code: 'uz', label: 'UZ (Asosiy)' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function LangTabs({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: MultilingualMap;
  onChange: (next: MultilingualMap) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
}) {
  const [active, setActive] = useState<keyof MultilingualMap>('uz');

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-[var(--text-secondary)]">
          {label}
        </label>
        <div className="flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-0.5 text-[11px] font-mono">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setActive(l.code)}
              className={`rounded-md px-2 py-0.5 transition-colors ${
                active === l.code
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {multiline ? (
        <textarea
          rows={rows}
          value={value[active] || ''}
          placeholder={
            placeholder ||
            (active === 'uz'
              ? 'Asosiy matn (UZ)'
              : 'Bo‘sh qolsa avtomatik UZ matni ko‘rinadi')
          }
          onChange={(e) => onChange({ ...value, [active]: e.target.value })}
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
        />
      ) : (
        <input
          value={value[active] || ''}
          placeholder={
            placeholder ||
            (active === 'uz'
              ? 'Asosiy matn (UZ)'
              : 'Bo‘sh qolsa avtomatik UZ matni ko‘rinadi')
          }
          onChange={(e) => onChange({ ...value, [active]: e.target.value })}
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
        />
      )}
    </div>
  );
}
