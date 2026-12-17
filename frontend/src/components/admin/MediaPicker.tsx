'use client';

import { Loader2, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { uploadAdminMedia } from '@/lib/admin-api';

export function MediaPicker({
  label,
  value,
  onChange,
  accept = 'image/png,image/jpeg,image/webp,image/avif',
}: {
  label: string;
  value: string;
  onChange: (url: string, originalName?: string) => void;
  accept?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const uploaded = await uploadAdminMedia(file);
      onChange(uploaded.url, uploaded.originalName);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Yuklashda xatolik');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-[var(--text-secondary)]">
        {label}
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... yoki https://..."
          className="min-w-0 flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-bright)]"
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-bright)] hover:bg-[var(--bg-elevated)]">
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          Yuklash
          <input
            type="file"
            accept={accept}
            onChange={handleFile}
            className="hidden"
          />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="rounded-xl border border-[var(--border-color)] p-2 text-[var(--text-muted)] hover:text-red-400"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
