'use client';

import { Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IconPicker } from '@/components/admin/IconPicker';
import { LangTabs } from '@/components/admin/LangTabs';
import { SortableList } from '@/components/admin/SortableList';
import { useAdminFeedback } from '@/components/admin/ToastConfirm';
import { adminFetch, ensureLangMap, type MultilingualMap } from '@/lib/admin-api';

interface AdminService {
  id: string;
  title: MultilingualMap;
  description: MultilingualMap;
  icon: string;
  isVisible: boolean;
}

const empty = () => ({
  id: '',
  title: { uz: '', ru: '', en: '' },
  description: { uz: '', ru: '', en: '' },
  icon: 'Code2',
  isVisible: true,
});

export default function AdminServicesPage() {
  const { toast, confirm } = useAdminFeedback();
  const [items, setItems] = useState<AdminService[]>([]);
  const [form, setForm] = useState(empty());
  const [editing, setEditing] = useState(false);

  const load = () => adminFetch<AdminService[]>('/admin/services').then(setItems).catch(() => undefined);
  useEffect(() => { void load(); }, []);

  async function save() {
    try {
      if (form.id) {
        await adminFetch(`/admin/services/${form.id}`, { method: 'PATCH', body: JSON.stringify(form) });
      } else {
        await adminFetch('/admin/services', { method: 'POST', body: JSON.stringify(form) });
      }
      setEditing(false);
      setForm(empty());
      await load();
      toast('Xizmat saqlandi!');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Xatolik', 'error');
    }
  }

  async function remove(id: string) {
    if (!(await confirm('Xizmatni o‘chirmoqchimisiz?'))) return;
    await adminFetch(`/admin/services/${id}`, { method: 'DELETE' });
    await load();
    toast('Xizmat o‘chirildi');
  }

  async function reorder(next: AdminService[]) {
    setItems(next);
    await adminFetch('/admin/services/reorder', { method: 'PATCH', body: JSON.stringify({ ids: next.map((i) => i.id) }) });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Xizmatlar (Services)</h1>
        <button type="button" onClick={() => { setForm(empty()); setEditing(true); }} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> Yangi xizmat
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <LangTabs label="Sarlavha" value={form.title} onChange={(title) => setForm({ ...form, title })} />
          <LangTabs label="Tavsif" value={form.description} onChange={(description) => setForm({ ...form, description })} multiline />
          <div className="grid gap-4 sm:grid-cols-2 items-start">
            <IconPicker value={form.icon} onChange={(icon) => setForm({ ...form, icon })} />
            <label className="flex items-center gap-2 text-sm sm:pt-7">
              <input type="checkbox" checked={form.isVisible} onChange={(e) => setForm({ ...form, isVisible: e.target.checked })} />
              Saytda ko‘rinsin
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
        renderItem={(s) => (
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{ensureLangMap(s.title).uz}</div>
              <div className="font-mono text-xs text-[var(--text-muted)]">Icon: {s.icon} · {s.isVisible ? 'Faol' : 'Yashirin'}</div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setForm({ id: s.id, title: ensureLangMap(s.title), description: ensureLangMap(s.description), icon: s.icon, isVisible: s.isVisible }); setEditing(true); }} className="rounded-lg border border-[var(--border-color)] p-1.5"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(s.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
