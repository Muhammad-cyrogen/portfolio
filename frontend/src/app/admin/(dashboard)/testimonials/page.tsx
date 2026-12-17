'use client';

import { Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LangTabs } from '@/components/admin/LangTabs';
import { SortableList } from '@/components/admin/SortableList';
import { adminFetch, ensureLangMap, type MultilingualMap } from '@/lib/admin-api';

interface AdminTestimonial {
  id: string;
  authorName: string;
  authorRole: MultilingualMap;
  content: MultilingualMap;
  rating: number;
  isVisible: boolean;
}

const empty = () => ({
  id: '',
  authorName: '',
  authorRole: { uz: '', ru: '', en: '' },
  content: { uz: '', ru: '', en: '' },
  rating: 5,
  isVisible: true,
});

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<AdminTestimonial[]>([]);
  const [form, setForm] = useState(empty());
  const [editing, setEditing] = useState(false);

  const load = () => adminFetch<AdminTestimonial[]>('/admin/testimonials').then(setItems).catch(() => undefined);
  useEffect(() => { void load(); }, []);

  async function save() {
    if (form.id) {
      await adminFetch(`/admin/testimonials/${form.id}`, { method: 'PATCH', body: JSON.stringify(form) });
    } else {
      await adminFetch('/admin/testimonials', { method: 'POST', body: JSON.stringify(form) });
    }
    setEditing(false);
    setForm(empty());
    await load();
  }

  async function remove(id: string) {
    if (!window.confirm('O‘chirmoqchimisiz?')) return;
    await adminFetch(`/admin/testimonials/${id}`, { method: 'DELETE' });
    await load();
  }

  async function reorder(next: AdminTestimonial[]) {
    setItems(next);
    await adminFetch('/admin/testimonials/reorder', { method: 'PATCH', body: JSON.stringify({ ids: next.map((i) => i.id) }) });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Mijozlar fikrlari</h1>
          <p className="text-xs text-[var(--text-secondary)]">Bo‘limlar sahifasidan yoqish/o‘chirish mumkin</p>
        </div>
        <button type="button" onClick={() => { setForm(empty()); setEditing(true); }} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> Qo‘shish
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={form.authorName} onChange={(e) => setForm({ ...form, authorName: e.target.value })} placeholder="Mijoz ismi *" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} placeholder="Reyting (1-5)" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
          </div>
          <LangTabs label="Lavozimi / Kompaniyasi" value={form.authorRole} onChange={(authorRole) => setForm({ ...form, authorRole })} />
          <LangTabs label="Fikr matni" value={form.content} onChange={(content) => setForm({ ...form, content })} multiline />
          <div className="flex gap-3">
            <button type="button" onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white"><Save className="h-4 w-4" /> Saqlash</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-xl border border-[var(--border-color)] px-5 py-2 text-sm">Bekor qilish</button>
          </div>
        </div>
      )}

      <SortableList
        items={items}
        onReorder={reorder}
        renderItem={(t) => (
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{t.authorName} ({t.rating}★)</div>
              <div className="text-xs text-[var(--text-muted)] line-clamp-1">{ensureLangMap(t.content).uz}</div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setForm({ id: t.id, authorName: t.authorName, authorRole: ensureLangMap(t.authorRole), content: ensureLangMap(t.content), rating: t.rating, isVisible: t.isVisible }); setEditing(true); }} className="rounded-lg border border-[var(--border-color)] p-1.5"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(t.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
