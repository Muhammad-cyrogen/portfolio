'use client';

import { Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IconPicker } from '@/components/admin/IconPicker';
import { SortableList } from '@/components/admin/SortableList';
import { useAdminFeedback } from '@/components/admin/ToastConfirm';
import { adminFetch } from '@/lib/admin-api';

interface AdminSkill {
  id: string;
  name: string;
  category: string;
  icon: string;
  level: number | null;
  showInMarquee: boolean;
}

const empty = () => ({ id: '', name: '', category: 'frontend', icon: 'Code2', level: 85, showInMarquee: true });

export default function AdminSkillsPage() {
  const { toast, confirm } = useAdminFeedback();
  const [items, setItems] = useState<AdminSkill[]>([]);
  const [form, setForm] = useState(empty());
  const [editing, setEditing] = useState(false);

  const load = () => adminFetch<AdminSkill[]>('/admin/skills').then(setItems).catch(() => undefined);
  useEffect(() => { void load(); }, []);

  async function save() {
    try {
      if (form.id) {
        await adminFetch(`/admin/skills/${form.id}`, { method: 'PATCH', body: JSON.stringify(form) });
      } else {
        await adminFetch('/admin/skills', { method: 'POST', body: JSON.stringify(form) });
      }
      setEditing(false);
      setForm(empty());
      await load();
      toast('Texnologiya saqlandi!');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Xatolik', 'error');
    }
  }

  async function remove(id: string) {
    if (!(await confirm('Texnologiyani o‘chirmoqchimisiz?'))) return;
    await adminFetch(`/admin/skills/${id}`, { method: 'DELETE' });
    await load();
    toast('O‘chirildi');
  }

  async function reorder(next: AdminSkill[]) {
    setItems(next);
    await adminFetch('/admin/skills/reorder', { method: 'PATCH', body: JSON.stringify({ ids: next.map((i) => i.id) }) });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Texnologiyalar (Skills)</h1>
        <button type="button" onClick={() => { setForm(empty()); setEditing(true); }} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> Qo‘shish
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nomi (React, NestJS...)" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm">
              <option value="frontend">frontend</option>
              <option value="backend">backend</option>
              <option value="design">design</option>
              <option value="nocode">nocode</option>
              <option value="ai">ai</option>
            </select>
            <input type="number" min={0} max={100} value={form.level} onChange={(e) => setForm({ ...form, level: Number(e.target.value) })} placeholder="Daraja %" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
          </div>
          <IconPicker value={form.icon} onChange={(icon) => setForm({ ...form, icon })} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.showInMarquee} onChange={(e) => setForm({ ...form, showInMarquee: e.target.checked })} />
            Marquee lentasida ko‘rsatish
          </label>
          <div className="flex gap-3">
            <button type="button" onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white"><Save className="h-4 w-4" /> Saqlash</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-xl border border-[var(--border-color)] px-5 py-2 text-sm">Bekor qilish</button>
          </div>
        </div>
      )}

      <SortableList
        items={items}
        onReorder={reorder}
        renderItem={(s) => (
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{s.name}</div>
              <div className="font-mono text-xs text-[var(--text-muted)]">{s.category} · {s.icon}</div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setForm({ id: s.id, name: s.name, category: s.category, icon: s.icon, level: s.level ?? 85, showInMarquee: s.showInMarquee }); setEditing(true); }} className="rounded-lg border border-[var(--border-color)] p-1.5"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(s.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
