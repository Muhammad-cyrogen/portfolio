'use client';

import { ExternalLink, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LangTabs } from '@/components/admin/LangTabs';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { SortableList } from '@/components/admin/SortableList';
import { MultilingualTiptap } from '@/components/admin/TiptapEditor';
import {
  adminFetch,
  ensureLangMap,
  type MultilingualMap,
} from '@/lib/admin-api';

interface AdminProject {
  id: string;
  slug: string;
  title: MultilingualMap;
  shortDesc: MultilingualMap;
  caseStudy: MultilingualMap;
  coverImage: string | null;
  techStack: string[];
  category: string;
  liveUrl: string | null;
  githubUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
}

const emptyForm = () => ({
  id: '',
  slug: '',
  title: { uz: '', ru: '', en: '' },
  shortDesc: { uz: '', ru: '', en: '' },
  caseStudy: { uz: '', ru: '', en: '' },
  coverImage: '',
  techStack: '',
  category: 'web',
  liveUrl: '',
  githubUrl: '',
  isFeatured: true,
  isPublished: true,
});

export default function AdminProjectsPage() {
  const [items, setItems] = useState<AdminProject[]>([]);
  const [form, setForm] = useState(emptyForm());
  const [editing, setEditing] = useState(false);

  const load = () =>
    adminFetch<AdminProject[]>('/admin/projects')
      .then(setItems)
      .catch(() => undefined);

  useEffect(() => {
    void load();
  }, []);

  function startEdit(p: AdminProject) {
    setForm({
      id: p.id,
      slug: p.slug,
      title: ensureLangMap(p.title),
      shortDesc: ensureLangMap(p.shortDesc),
      caseStudy: ensureLangMap(p.caseStudy),
      coverImage: p.coverImage || '',
      techStack: (p.techStack || []).join(', '),
      category: p.category || 'web',
      liveUrl: p.liveUrl || '',
      githubUrl: p.githubUrl || '',
      isFeatured: p.isFeatured,
      isPublished: p.isPublished,
    });
    setEditing(true);
  }

  async function save() {
    const payload = {
      slug: form.slug,
      title: form.title,
      shortDesc: form.shortDesc,
      caseStudy: form.caseStudy,
      coverImage: form.coverImage || null,
      techStack: form.techStack.split(',').map((s) => s.trim()).filter(Boolean),
      category: form.category,
      liveUrl: form.liveUrl || null,
      githubUrl: form.githubUrl || null,
      isFeatured: form.isFeatured,
      isPublished: form.isPublished,
    };

    if (form.id) {
      await adminFetch(`/admin/projects/${form.id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
    } else {
      await adminFetch('/admin/projects', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    setEditing(false);
    setForm(emptyForm());
    await load();
  }

  async function remove(id: string) {
    if (!window.confirm('Loyihani o‘chirmoqchimisiz?')) return;
    await adminFetch(`/admin/projects/${id}`, { method: 'DELETE' });
    await load();
  }

  async function handleReorder(next: AdminProject[]) {
    setItems(next);
    await adminFetch('/admin/projects/reorder', {
      method: 'PATCH',
      body: JSON.stringify({ ids: next.map((i) => i.id) }),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Loyihalar (Projects)</h1>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm());
            setEditing(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Yangi loyiha
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs text-[var(--text-secondary)]">Slug (URL) *</label>
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="my-project-slug" className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-mono" />
            </div>
            <div>
              <label className="text-xs text-[var(--text-secondary)]">Kategoriya</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm">
                <option value="web">web</option>
                <option value="telegram">telegram</option>
                <option value="tools">tools</option>
              </select>
            </div>
          </div>

          <LangTabs label="Loyiha nomi" value={form.title} onChange={(title) => setForm({ ...form, title })} />
          <LangTabs label="Qisqa tavsif" value={form.shortDesc} onChange={(shortDesc) => setForm({ ...form, shortDesc })} multiline />
          <MultilingualTiptap label="Case Study (Batafsil sahifa)" value={form.caseStudy} onChange={(caseStudy) => setForm({ ...form, caseStudy })} />
          <MediaPicker label="Muqova rasmi" value={form.coverImage} onChange={(coverImage) => setForm({ ...form, coverImage })} />

          <div className="grid gap-4 sm:grid-cols-3">
            <input value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })} placeholder="Texnologiyalar (React, NestJS...)" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} placeholder="Live URL" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} placeholder="GitHub URL" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
              Nashr qilingan (Published)
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
              Tanlangan (Featured)
            </label>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white">
              <Save className="h-4 w-4" /> Saqlash
            </button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-xl border border-[var(--border-color)] px-5 py-2 text-sm">
              Bekor qilish
            </button>
          </div>
        </div>
      )}

      <SortableList
        items={items}
        onReorder={handleReorder}
        renderItem={(p) => (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-semibold text-sm text-[var(--text-primary)]">
                {ensureLangMap(p.title).uz || p.slug}
              </div>
              <div className="font-mono text-xs text-[var(--text-muted)]">
                /{p.slug} · {p.category} · {p.isPublished ? 'Published' : 'Draft'}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`/uz/projects/${p.slug}?preview=1`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[var(--border-color)] px-2.5 py-1.5 text-xs text-[var(--accent-bright)] inline-flex items-center gap-1"
              >
                Preview <ExternalLink className="h-3 w-3" />
              </a>
              <button type="button" onClick={() => startEdit(p)} className="rounded-lg border border-[var(--border-color)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                <Pencil className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => remove(p.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
