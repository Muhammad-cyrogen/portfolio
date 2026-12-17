'use client';

import { Pencil, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LangTabs } from '@/components/admin/LangTabs';
import { SortableList } from '@/components/admin/SortableList';
import { adminFetch, ensureLangMap, type MultilingualMap } from '@/lib/admin-api';

interface AdminSection {
  id: string;
  key: string;
  navLabel: MultilingualMap;
  eyebrow: MultilingualMap;
  heading: MultilingualMap;
  subheading: MultilingualMap;
  isVisible: boolean;
  order: number;
}

export default function AdminSectionsPage() {
  const [sections, setSections] = useState<AdminSection[]>([]);
  const [editing, setEditing] = useState<AdminSection | null>(null);

  const load = () => adminFetch<AdminSection[]>('/admin/sections').then(setSections).catch(() => undefined);
  useEffect(() => { void load(); }, []);

  async function toggleVisible(sec: AdminSection) {
    await adminFetch(`/admin/sections/${sec.key}`, {
      method: 'PATCH',
      body: JSON.stringify({ isVisible: !sec.isVisible }),
    });
    await load();
  }

  async function reorder(next: AdminSection[]) {
    setSections(next);
    await adminFetch('/admin/sections/reorder', {
      method: 'PATCH',
      body: JSON.stringify({ keys: next.map((s) => s.key) }),
    });
  }

  async function saveEdit() {
    if (!editing) return;
    await adminFetch(`/admin/sections/${editing.key}`, {
      method: 'PATCH',
      body: JSON.stringify({
        navLabel: editing.navLabel,
        eyebrow: editing.eyebrow,
        heading: editing.heading,
        subheading: editing.subheading,
        isVisible: editing.isVisible,
      }),
    });
    setEditing(null);
    await load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Bo‘limlar boshqaruvi</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Drag-and-drop orqali tartiblang, istalgan bo‘limni yoqing/o‘chiring va 3 tilli sarlavhalarini tahrirlang.
        </p>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <div className="font-mono text-xs uppercase text-[var(--accent-bright)]">
            Bo‘lim: #{editing.key}
          </div>
          <LangTabs label="Menyu nomi (Header/Footer)" value={editing.navLabel} onChange={(navLabel) => setEditing({ ...editing, navLabel })} />
          <LangTabs label="Kichik ustki sarlavha (Eyebrow)" value={editing.eyebrow} onChange={(eyebrow) => setEditing({ ...editing, eyebrow })} />
          <LangTabs label="Asosiy sarlavha (H2)" value={editing.heading} onChange={(heading) => setEditing({ ...editing, heading })} />
          <LangTabs label="Qisqa izoh (Subheading)" value={editing.subheading} onChange={(subheading) => setEditing({ ...editing, subheading })} multiline />
          <div className="flex gap-3">
            <button type="button" onClick={saveEdit} className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white">
              <Save className="h-4 w-4" /> Saqlash
            </button>
            <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[var(--border-color)] px-5 py-2 text-sm">
              Bekor qilish
            </button>
          </div>
        </div>
      )}

      <SortableList
        items={sections}
        onReorder={reorder}
        renderItem={(sec) => (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">
                {ensureLangMap(sec.navLabel).uz}{' '}
                <span className="font-mono text-xs text-[var(--text-muted)]">(#{sec.key})</span>
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                {ensureLangMap(sec.heading).uz}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-mono">
                <input type="checkbox" checked={sec.isVisible} onChange={() => toggleVisible(sec)} />
                {sec.isVisible ? 'Ko‘rinadi' : 'Yashirin'}
              </label>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...sec,
                    navLabel: ensureLangMap(sec.navLabel),
                    eyebrow: ensureLangMap(sec.eyebrow),
                    heading: ensureLangMap(sec.heading),
                    subheading: ensureLangMap(sec.subheading),
                  })
                }
                className="rounded-lg border border-[var(--border-color)] p-1.5"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
