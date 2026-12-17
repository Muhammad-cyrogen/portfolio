'use client';

import { FileText, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { adminFetch } from '@/lib/admin-api';

interface CvDoc {
  lang: string;
  fileUrl: string;
  fileName: string;
  downloadsCount: number;
}

export default function AdminCvPage() {
  const [docs, setDocs] = useState<CvDoc[]>([]);

  const load = () => adminFetch<CvDoc[]>('/admin/cv').then(setDocs).catch(() => undefined);
  useEffect(() => { void load(); }, []);

  async function saveLang(lang: string, fileUrl: string, fileName?: string) {
    if (!fileUrl) return;
    await adminFetch(`/admin/cv/${lang}`, {
      method: 'PUT',
      body: JSON.stringify({ fileUrl, fileName: fileName || `CV-${lang.toUpperCase()}.pdf` }),
    });
    await load();
  }

  async function remove(lang: string) {
    if (!window.confirm(`${lang.toUpperCase()} CV faylini o‘chirmoqchimisiz?`)) return;
    await adminFetch(`/admin/cv/${lang}`, { method: 'DELETE' });
    await load();
  }

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold">CV / Rezyume (PDF)</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {(['uz', 'ru', 'en'] as const).map((lang) => {
          const doc = docs.find((d) => d.lang === lang);
          return (
            <div key={lang} className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase text-[var(--accent-bright)]">
                  <FileText className="h-4 w-4" /> CV ({lang})
                </span>
                {doc && (
                  <button type="button" onClick={() => remove(lang)} className="text-red-400 hover:text-red-300">
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <MediaPicker
                label="PDF fayl yuklash"
                value={doc?.fileUrl || ''}
                accept="application/pdf"
                onChange={(url, name) => void saveLang(lang, url, name)}
              />
              {doc && (
                <div className="text-xs text-[var(--text-secondary)]">
                  Yuklab olingan: <b className="font-mono text-[var(--text-primary)]">{doc.downloadsCount}</b> marta
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
