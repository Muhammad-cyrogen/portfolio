'use client';

import { Download, KeyRound, Plus, Save, Send, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LangTabs } from '@/components/admin/LangTabs';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { useAdminFeedback } from '@/components/admin/ToastConfirm';
import { adminFetch, ensureLangMap, type MultilingualMap } from '@/lib/admin-api';
import type { SocialLinkItem } from '@/lib/types';

export default function AdminSettingsPage() {
  const { toast } = useAdminFeedback();
  const [siteName, setSiteName] = useState('Muhammadyusuf');
  const [logoUrl, setLogoUrl] = useState('');
  const [ogImageUrl, setOgImageUrl] = useState('');
  const [seoTitle, setSeoTitle] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [seoDescription, setSeoDescription] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [footerText, setFooterText] = useState<MultilingualMap>({ uz: '', ru: '', en: '' });
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>([]);

  const [telegramBotToken, setTelegramBotToken] = useState('');
  const [telegramMasked, setTelegramMasked] = useState<string | null>(null);
  const [telegramChatId, setTelegramChatId] = useState('');
  const [telegramEnabled, setTelegramEnabled] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    adminFetch<Record<string, unknown>>('/admin/settings')
      .then((s) => {
        if (!s) return;
        setSiteName(String(s.siteName || 'Muhammadyusuf'));
        setLogoUrl(String(s.logoUrl || ''));
        setOgImageUrl(String(s.ogImageUrl || ''));
        setSeoTitle(ensureLangMap(s.seoTitle));
        setSeoDescription(ensureLangMap(s.seoDescription));
        setFooterText(ensureLangMap(s.footerText));
        if (Array.isArray(s.socialLinks)) setSocialLinks(s.socialLinks as SocialLinkItem[]);
        setTelegramMasked((s.telegramBotTokenMasked as string) || null);
        setTelegramChatId(String(s.telegramChatId || ''));
        setTelegramEnabled(Boolean(s.telegramEnabled));
      })
      .catch(() => undefined);
  }, []);

  async function saveSettings() {
    setMsg('');
    setErr('');
    try {
      const updated = await adminFetch<{ telegramBotTokenMasked?: string | null }>('/admin/settings', {
        method: 'PATCH',
        body: JSON.stringify({
          siteName,
          logoUrl: logoUrl || null,
          ogImageUrl: ogImageUrl || null,
          seoTitle,
          seoDescription,
          footerText,
          socialLinks,
          telegramChatId: telegramChatId || null,
          telegramEnabled,
          ...(telegramBotToken.trim() ? { telegramBotToken: telegramBotToken.trim() } : {}),
        }),
      });
      setTelegramBotToken('');
      setTelegramMasked(updated.telegramBotTokenMasked || telegramMasked);
      setMsg('Sozlamalar saqlandi!');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Xatolik');
    }
  }

  async function testTelegram() {
    setMsg('');
    setErr('');
    try {
      await adminFetch('/admin/settings/telegram/test', { method: 'POST' });
      setMsg('Telegram test xabari muvaffaqiyatli yuborildi!');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Telegram xatosi');
    }
  }

  async function changePassword() {
    setMsg('');
    setErr('');
    try {
      await adminFetch('/auth/password', {
        method: 'PATCH',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setMsg('Admin paroli muvaffaqiyatli o‘zgartirildi!');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Parolni o‘zgartirishda xatolik');
    }
  }

  async function downloadBackup() {
    try {
      const data = await adminFetch<Record<string, unknown>>('/admin/backup');
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('JSON zaxira nusxasi yuklab olindi!');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Backup xatosi', 'error');
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-2xl font-bold">Sozlamalar & Xavfsizlik</h1>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={downloadBackup} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-bright)]">
            <Download className="h-4 w-4" /> JSON Backup
          </button>
          <button type="button" onClick={saveSettings} className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white">
            <Save className="h-4 w-4" /> Saqlash
          </button>
        </div>
      </div>

      {msg && <div className="rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-4 py-2.5 text-sm text-[var(--accent-bright)]">{msg}</div>}
      {err && <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">{err}</div>}

      {/* SEO & Branding */}
      <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
        <h2 className="font-heading text-base font-bold">Sayt va SEO sozlamalari</h2>
        <input value={siteName} onChange={(e) => setSiteName(e.target.value)} placeholder="Sayt / Brend nomi" className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
        <div className="grid gap-4 sm:grid-cols-2">
          <MediaPicker label="Logo rasmi (ixtiyoriy)" value={logoUrl} onChange={setLogoUrl} />
          <MediaPicker label="OpenGraph (OG) rasm" value={ogImageUrl} onChange={setOgImageUrl} />
        </div>
        <LangTabs label="SEO Meta Title" value={seoTitle} onChange={setSeoTitle} />
        <LangTabs label="SEO Meta Description" value={seoDescription} onChange={setSeoDescription} multiline />
        <LangTabs label="Footer matni" value={footerText} onChange={setFooterText} />
      </div>

      {/* Social Links */}
      <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold">Ijtimoiy tarmoqlar va Aloqa</h2>
          <button
            type="button"
            onClick={() =>
              setSocialLinks([
                ...socialLinks,
                { id: `link-${Date.now()}`, label: '', handle: '', url: '', icon: 'Link' },
              ])
            }
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-1 text-xs text-[var(--accent-bright)]"
          >
            <Plus className="h-3.5 w-3.5" /> Qo‘shish
          </button>
        </div>
        {socialLinks.map((link, idx) => (
          <div key={link.id} className="grid gap-2 sm:grid-cols-12 items-center">
            <input value={link.label} onChange={(e) => { const n = [...socialLinks]; n[idx] = { ...n[idx], label: e.target.value }; setSocialLinks(n); }} placeholder="Nomi" className="sm:col-span-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-xs" />
            <input value={link.handle} onChange={(e) => { const n = [...socialLinks]; n[idx] = { ...n[idx], handle: e.target.value }; setSocialLinks(n); }} placeholder="@username" className="sm:col-span-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-mono" />
            <input value={link.url} onChange={(e) => { const n = [...socialLinks]; n[idx] = { ...n[idx], url: e.target.value }; setSocialLinks(n); }} placeholder="https://..." className="sm:col-span-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-mono" />
            <input value={link.icon} onChange={(e) => { const n = [...socialLinks]; n[idx] = { ...n[idx], icon: e.target.value }; setSocialLinks(n); }} placeholder="Icon" className="sm:col-span-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-2 text-xs font-mono" />
            <button type="button" onClick={() => setSocialLinks(socialLinks.filter((_, i) => i !== idx))} className="sm:col-span-1 rounded-lg border border-red-500/30 p-2 text-red-400">
              <Trash2 className="h-3.5 w-3.5 mx-auto" />
            </button>
          </div>
        ))}
      </div>

      {/* Telegram Bot */}
      <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-bold">Telegram Bot (AES-256-GCM shifrlangan)</h2>
          <button type="button" onClick={testTelegram} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-bright)]">
            <Send className="h-3.5 w-3.5" /> Test xabar yuborish
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs text-[var(--text-secondary)]">
              Bot Token {telegramMasked ? `(Saqlangan: ${telegramMasked})` : ''}
            </label>
            <input
              type="password"
              value={telegramBotToken}
              onChange={(e) => setTelegramBotToken(e.target.value)}
              placeholder="Yangi token kiriting (o‘zgartirish uchun)"
              className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-mono"
            />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)]">Chat ID</label>
            <input
              value={telegramChatId}
              onChange={(e) => setTelegramChatId(e.target.value)}
              placeholder="123456789"
              className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-mono"
            />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={telegramEnabled} onChange={(e) => setTelegramEnabled(e.target.checked)} />
          Contact form xabarlarini Telegram botga yuborish
        </label>
      </div>

      {/* Change Admin Password */}
      <div className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
        <h2 className="flex items-center gap-2 font-heading text-base font-bold">
          <KeyRound className="h-4 w-4 text-[var(--accent-bright)]" /> Admin parolini o‘zgartirish
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Joriy parol" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Yangi parol (kamida 8 belgi)" className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm" />
        </div>
        <button type="button" onClick={changePassword} className="rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-white">
          Parolni yangilash
        </button>
      </div>
    </div>
  );
}
