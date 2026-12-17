'use client';

import { Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LangTabs } from '@/components/admin/LangTabs';
import { SortableList } from '@/components/admin/SortableList';
import { adminFetch, ensureLangMap, type MultilingualMap } from '@/lib/admin-api';

interface AdminExp {
  id: string;
  company: string;
  role: MultilingualMap;
  description: MultilingualMap;
  location: MultilingualMap;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
}

const empty = () => ({
  id: '',
  company: '',
  role: { uz: '', ru: '', en: '' },
  description: { uz: '', ru: '', en: '' },
  location: { uz: '', ru: '', en: '' },
  startDate: new Date().toISOString().slice(0, 10),
  endDate: '',
  isCurrent: true,
});

export default function AdminExperiencePage() {
  const [items, setItems] = useState<AdminExp[]>([]);
  const [form, setForm] = useState(empty());
  const [editing, setEditing] = useState(false);

  const load = () => adminFetch<AdminExp[]>('/admin/experience').then(setItems).catch(() => undefined);
  useEffect(() => { void load(); }, []);

  async function save() {
    const payload = { ...form, endDate: form.isCurrent ? null : form.endDate || null };
    if (form.id) {
      await adminFetch(`/admin/experience/${form.id}`, { method: 'PATCH', body: JSON.stringify(payload) });
    } else {
      await adminFetch('/admin/experience', { method: 'POST', body: JSON.stringify(payload) });
    }
    setEditing(false);
    setForm(empty());
    await load();
  }

  async function remove(id: string) {
    if (!window.confirm('O‘chirmoqchimisiz?')) return;
    await adminFetch(`/admin/experience/${id}`, { method: 'DELETE' });
    await load();
  }

  async function reorder(next: AdminExp[]) {
    setItems(next);
    await adminFetch('/admin/experience/reorder', { method: 'PATCH', body: JSON.stringify({ ids: next.map((i) => i.id) }) });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Ish tajribasi (Experience)</h1>
        <button type="button" onClick={() => { setForm(empty()); setEditing(true); }} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> Qo‘shish
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Kompaniya nomi *" className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
          <LangTabs label="Lavozim" value={form.role} onChange={(role) => setForm({ ...form, role })} />
          <LangTabs label="Tavsif" value={form.description} onChange={(description) => setForm({ ...form, description })} multiline />
          <LangTabs label="Joylashuv" value={form.location} onChange={(location) => setForm({ ...form, location })} />
          <div className="grid gap-4 sm:grid-cols-3 items-center">
            <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input type="date" disabled={form.isCurrent} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm disabled:opacity-40" />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isCurrent} onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })} />
              Hozirgi ish joyim
            </label>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white"><Save className="h-4 w-4" /> Saqlash</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-xl border border-[var(--border-color)] px-5 py-2 text-sm">Bekor qilish</button>
          </div>
        </div>
      )}

      <SortableList
        items={items}
        onReorder={reorder}
        renderItem={(e) => (
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{ensureLangMap(e.role).uz} — {e.company}</div>
              <div className="font-mono text-xs text-[var(--text-muted)]">{e.startDate.slice(0, 10)} → {e.isCurrent ? 'Hozir' : e.endDate?.slice(0, 10)}</div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setForm({ id: e.id, company: e.company, role: ensureLangMap(e.role), description: ensureLangMap(e.description), location: ensureLangMap(e.location), startDate: e.startDate.slice(0, 10), endDate: e.endDate ? e.endDate.slice(0, 10) : '', isCurrent: e.isCurrent }); setEditing(true); }} className="rounded-lg border border-[var(--border-color)] p-1.5"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(e.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
