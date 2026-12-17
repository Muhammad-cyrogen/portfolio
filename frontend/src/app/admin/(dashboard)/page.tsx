'use client';

import { Download, Eye, FolderKanban, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { adminFetch } from '@/lib/admin-api';

interface AnalyticsSummary {
  range: string;
  totals: {
    pageViews: number;
    projectViews: number;
    blogViews: number;
    cvDownloads: number;
    totalViews: number;
    unreadMessages: number;
    totalMessages: number;
  };
  dailySeries: Array<{ date: string; views: number; downloads: number }>;
  topProjects: Array<{ id: string; slug: string; title: { uz?: string }; viewsCount: number }>;
  topPosts: Array<{ id: string; slug: string; title: { uz?: string }; viewsCount: number }>;
}

export default function AdminDashboardPage() {
  const [range, setRange] = useState<'7d' | '30d' | 'all'>('30d');
  const [data, setData] = useState<AnalyticsSummary | null>(null);

  useEffect(() => {
    adminFetch<AnalyticsSummary>(`/admin/analytics/summary?range=${range}`)
      .then(setData)
      .catch(() => undefined);
  }, [range]);

  const totals = data?.totals;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
            Dashboard & Analytics
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Botlardan tozalangan real tashriflar va loyiha ko‘rishlar statistikasi
          </p>
        </div>

        <div className="flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-1 text-xs font-mono">
          {(['7d', '30d', 'all'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-lg px-3 py-1 uppercase ${
                range === r
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Jami ko‘rishlar', value: totals?.totalViews ?? 0, icon: Eye },
          { label: 'Loyiha ko‘rishlari', value: totals?.projectViews ?? 0, icon: FolderKanban },
          { label: 'CV yuklab olishlar', value: totals?.cvDownloads ?? 0, icon: Download },
          { label: 'Yangi xabarlar', value: totals?.unreadMessages ?? 0, icon: Mail },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>{card.label}</span>
                <Icon className="h-4 w-4 text-[var(--accent-bright)]" />
              </div>
              <div className="mt-2 font-mono text-3xl font-bold text-[var(--text-primary)]">
                {card.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Area Chart */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
        <h2 className="mb-4 font-heading text-sm font-bold text-[var(--text-primary)]">
          Kunlik tashriflar grafigi
        </h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data?.dailySeries || []}>
              <defs>
                <linearGradient id="emeraldFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(159,179,172,0.12)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9FB3AC' }} />
              <YAxis tick={{ fontSize: 11, fill: '#9FB3AC' }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="views"
                stroke="#34D399"
                fill="url(#emeraldFill)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Projects & Posts */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
          <h3 className="mb-3 font-heading text-sm font-bold">Top Loyihalar</h3>
          <div className="space-y-2 text-sm">
            {(data?.topProjects || []).map((p) => (
              <div key={p.id} className="flex items-center justify-between border-b border-[var(--border-color)] pb-2 last:border-0">
                <span className="truncate">{p.title?.uz || p.slug}</span>
                <span className="font-mono text-xs text-[var(--accent-bright)]">
                  {p.viewsCount}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
          <h3 className="mb-3 font-heading text-sm font-bold">Top Maqolalar</h3>
          <div className="space-y-2 text-sm">
            {(data?.topPosts || []).map((p) => (
              <div key={p.id} className="flex items-center justify-between border-b border-[var(--border-color)] pb-2 last:border-0">
                <span className="truncate">{p.title?.uz || p.slug}</span>
                <span className="font-mono text-xs text-[var(--accent-bright)]">
                  {p.viewsCount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
