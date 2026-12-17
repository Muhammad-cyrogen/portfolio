'use client';

import { RefreshCw, Send, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';

interface ContactMsg {
  id: string;
  name: string;
  contact: string;
  subject: string | null;
  message: string;
  status: 'NEW' | 'READ' | 'REPLIED' | 'ARCHIVED';
  telegramSent: boolean;
  telegramError: string | null;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMsg[]>([]);
  const [filter, setFilter] = useState<string>('');

  const load = () =>
    adminFetch<ContactMsg[]>(`/admin/contact${filter ? `?status=${filter}` : ''}`)
      .then(setMessages)
      .catch(() => undefined);

  useEffect(() => {
    void load();
  }, [filter]);

  async function updateStatus(id: string, status: ContactMsg['status']) {
    await adminFetch(`/admin/contact/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await load();
  }

  async function resendTelegram(id: string) {
    await adminFetch(`/admin/contact/${id}/resend-telegram`, { method: 'POST' });
    await load();
  }

  async function remove(id: string) {
    if (!window.confirm('Xabarni o‘chirmoqchimisiz?')) return;
    await adminFetch(`/admin/contact/${id}`, { method: 'DELETE' });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-2xl font-bold">Xabarlar (Inbox)</h1>
        <div className="flex gap-1.5 text-xs font-mono">
          {['', 'NEW', 'READ', 'REPLIED', 'ARCHIVED'].map((st) => (
            <button
              key={st || 'ALL'}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg px-3 py-1.5 ${
                filter === st
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'border border-[var(--border-color)] text-[var(--text-secondary)]'
              }`}
            >
              {st || 'ALL'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {messages.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 text-center text-sm text-[var(--text-secondary)]">
            Hozircha xabarlar yo‘q.
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-sm text-[var(--text-primary)]">
                    {m.name} <span className="font-mono text-xs text-[var(--accent-bright)]">({m.contact})</span>
                  </div>
                  {m.subject && <div className="text-xs text-[var(--text-secondary)]">Mavzu: {m.subject}</div>}
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">{new Date(m.createdAt).toLocaleString()}</div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={m.status}
                    onChange={(e) => updateStatus(m.id, e.target.value as ContactMsg['status'])}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-mono"
                  >
                    <option value="NEW">NEW</option>
                    <option value="READ">READ</option>
                    <option value="REPLIED">REPLIED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                  {!m.telegramSent && (
                    <button
                      type="button"
                      onClick={() => resendTelegram(m.id)}
                      title={m.telegramError || 'Telegramga qayta yuborish'}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300"
                    >
                      <RefreshCw className="h-3 w-3" /> TG Qayta yuborish
                    </button>
                  )}
                  {m.telegramSent && (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-2 py-1 text-[11px] text-[var(--accent-bright)]">
                      <Send className="h-3 w-3" /> TG ✓
                    </span>
                  )}
                  <button type="button" onClick={() => remove(m.id)} className="rounded-lg border border-red-500/30 p-1.5 text-red-400">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="whitespace-pre-wrap text-sm text-[var(--text-secondary)]">{m.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
