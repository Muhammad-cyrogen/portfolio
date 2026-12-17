'use client';

import { Copy, Sparkles, Trash2, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
import { adminFetch, uploadAdminMedia } from '@/lib/admin-api';

interface MediaItem {
  id: string;
  fileName: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
}

export default function AdminMediaPage() {
  const [files, setFiles] = useState<MediaItem[]>([]);
  const [orphansCount, setOrphansCount] = useState<number>(0);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [all, orphans] = await Promise.all([
      adminFetch<MediaItem[]>('/admin/media').catch(() => []),
      adminFetch<MediaItem[]>('/admin/media/orphans').catch(() => []),
    ]);
    setFiles(all);
    setOrphansCount(orphans.length);
  };

  useEffect(() => {
    void load();
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setMsg('');
    try {
      await uploadAdminMedia(file);
      await load();
      setMsg('Fayl muvaffaqiyatli yuklandi (rasmlar avtomatik WebP qilindi).');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Xatolik');
    }
    e.target.value = '';
  }

  async function cleanOrphans() {
    if (!window.confirm(`${orphansCount} ta ishlatilmayotgan faylni o‘chirmoqchimisiz?`)) return;
    const res = await adminFetch<{ deletedCount: number }>('/admin/media/orphans', { method: 'DELETE' });
    setMsg(`${res.deletedCount} ta ortiqcha fayl tozalandi.`);
    await load();
  }

  async function remove(id: string) {
    if (!window.confirm('Faylni o‘chirmoqchimisiz?')) return;
    await adminFetch(`/admin/media/${id}`, { method: 'DELETE' });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-2xl font-bold">Media Kutubxona</h1>
        <div className="flex flex-wrap gap-2">
          {orphansCount > 0 && (
            <button
              type="button"
              onClick={cleanOrphans}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {orphansCount} ta ortiqcha faylni tozalash
            </button>
          )}
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white">
            <Upload className="h-4 w-4" /> Yuklash (PNG/JPG/WebP/PDF)
            <input type="file" accept="image/png,image/jpeg,image/webp,image/avif,application/pdf" onChange={handleUpload} className="hidden" />
          </label>
        </div>
      </div>

      {msg && (
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--accent-bright)]">
          {msg}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {files.map((f) => (
          <div key={f.id} className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
            {f.mimeType.startsWith('image/') ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={f.url} alt={f.originalName} className="h-36 w-full object-cover border-b border-[var(--border-color)]" />
            ) : (
              <div className="flex h-36 items-center justify-center bg-[var(--bg-secondary)] font-mono text-xs text-[var(--accent-bright)]">
                PDF
              </div>
            )}
            <div className="p-3 space-y-2">
              <div className="truncate text-xs font-medium">{f.originalName}</div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                {(f.size / 1024).toFixed(1)} KB
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(f.url)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-color)] py-1 text-xs"
                >
                  <Copy className="h-3 w-3" /> URL
                </button>
                <button type="button" onClick={() => remove(f.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
