'use client';

import { ExternalLink, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LangTabs } from '@/components/admin/LangTabs';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { MultilingualTiptap } from '@/components/admin/TiptapEditor';
import {
  adminFetch,
  ensureLangMap,
  type MultilingualMap,
} from '@/lib/admin-api';

interface AdminPost {
  id: string;
  slug: string;
  title: MultilingualMap;
  excerpt: MultilingualMap;
  content: MultilingualMap;
  coverImage: string | null;
  tags: string[];
  readingTime: number;
  isPublished: boolean;
}

const emptyPost = () => ({
  id: '',
  slug: '',
  title: { uz: '', ru: '', en: '' },
  excerpt: { uz: '', ru: '', en: '' },
  content: { uz: '', ru: '', en: '' },
  coverImage: '',
  tags: '',
  readingTime: 4,
  isPublished: false,
});

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [form, setForm] = useState(emptyPost());
  const [editing, setEditing] = useState(false);

  const load = () =>
    adminFetch<AdminPost[]>('/admin/blog').then(setPosts).catch(() => undefined);

  useEffect(() => {
    void load();
  }, []);

  async function save() {
    const payload = {
      slug: form.slug,
      title: form.title,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage || null,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      readingTime: Number(form.readingTime) || 3,
      isPublished: form.isPublished,
    };

    if (form.id) {
      await adminFetch(`/admin/blog/${form.id}`, { method: 'PATCH', body: JSON.stringify(payload) });
    } else {
      await adminFetch('/admin/blog', { method: 'POST', body: JSON.stringify(payload) });
    }
    setEditing(false);
    setForm(emptyPost());
    await load();
  }

  async function remove(id: string) {
    if (!window.confirm('Maqolani o‘chirmoqchimisiz?')) return;
    await adminFetch(`/admin/blog/${id}`, { method: 'DELETE' });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Blog / Maqolalar</h1>
        <button
          type="button"
          onClick={() => {
            setForm(emptyPost());
            setEditing(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Yangi maqola
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="slug-url *" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-mono" />
            <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="Teglar (Next.js, NestJS)" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
            <input type="number" value={form.readingTime} onChange={(e) => setForm({ ...form, readingTime: Number(e.target.value) })} placeholder="O‘qish vaqti (daq)" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
          </div>
          <LangTabs label="Sarlavha" value={form.title} onChange={(title) => setForm({ ...form, title })} />
          <LangTabs label="Qisqa mazmun" value={form.excerpt} onChange={(excerpt) => setForm({ ...form, excerpt })} multiline />
          <MultilingualTiptap label="Maqola matni" value={form.content} onChange={(content) => setForm({ ...form, content })} />
          <MediaPicker label="Muqova rasmi" value={form.coverImage} onChange={(coverImage) => setForm({ ...form, coverImage })} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
            Nashr qilish (Published)
          </label>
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

      <div className="space-y-2.5">
        {posts.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4">
            <div>
              <div className="text-sm font-semibold">{ensureLangMap(p.title).uz || p.slug}</div>
              <div className="font-mono text-xs text-[var(--text-muted)]">
                /{p.slug} · {p.isPublished ? 'Published' : 'Draft'}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a href={`/uz/blog/${p.slug}?preview=1`} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-[var(--border-color)] px-2.5 py-1.5 text-xs text-[var(--accent-bright)] inline-flex items-center gap-1">
                Preview <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setForm({
                    id: p.id,
                    slug: p.slug,
                    title: ensureLangMap(p.title),
                    excerpt: ensureLangMap(p.excerpt),
                    content: ensureLangMap(p.content),
                    coverImage: p.coverImage || '',
                    tags: (p.tags || []).join(', '),
                    readingTime: p.readingTime || 3,
                    isPublished: p.isPublished,
                  });
                  setEditing(true);
                }}
                className="rounded-lg border border-[var(--border-color)] p-1.5"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => remove(p.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
