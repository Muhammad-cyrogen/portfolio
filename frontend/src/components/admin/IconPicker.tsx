'use client';

import { useState } from 'react';
import { DynamicIcon } from '@/components/public/MotionPrimitives';

const PRESET_ICONS = [
  'Globe',
  'Code2',
  'Bot',
  'Sparkles',
  'FileSpreadsheet',
  'Presentation',
  'MonitorCog',
  'Layers',
  'Server',
  'Database',
  'Cpu',
  'Terminal',
  'Palette',
  'Figma',
  'Layout',
  'Smartphone',
  'Rocket',
  'Zap',
  'Shield',
  'Send',
  'Mail',
  'Megaphone',
  'Linkedin',
  'Link',
  'Briefcase',
  'BookOpen',
  'BarChart3',
  'Cloud',
  'Wrench',
  'Atom',
  'FileCode2',
  'Image',
];

export function IconPicker({
  label = 'Ikonka tanlash',
  value,
  onChange,
}: {
  label?: string;
  value: string;
  onChange: (iconName: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-[var(--text-secondary)]">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] hover:border-[var(--accent-bright)]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-bright)]">
            <DynamicIcon name={value || 'Code2'} className="h-4 w-4" />
          </span>
          <span className="font-mono text-xs">{value || 'Code2'}</span>
        </button>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Lucide nomi..."
          className="min-w-0 flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
        />
      </div>

      {open && (
        <div className="grid grid-cols-6 gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-2.5 sm:grid-cols-8">
          {PRESET_ICONS.map((name) => {
            const selected = value === name;
            return (
              <button
                key={name}
                type="button"
                title={name}
                onClick={() => {
                  onChange(name);
                  setOpen(false);
                }}
                className={`flex flex-col items-center justify-center rounded-lg p-2 transition-colors ${
                  selected
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-bright)]'
                }`}
              >
                <DynamicIcon name={name} className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
