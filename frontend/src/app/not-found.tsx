import { ArrowLeft, Compass } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg-primary)] px-4 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl opacity-25"
        style={{
          background:
            'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-md space-y-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-8 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-primary)]/15 text-[var(--accent-bright)]">
          <Compass className="h-7 w-7" />
        </div>
        <div className="font-mono text-5xl font-bold text-[var(--accent-bright)]">
          404
        </div>
        <h1 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
          Sahifa topilmadi
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Siz qidirayotgan sahifa ko‘chirilgan yoki mavjud emas.
        </p>
        <Link
          href="/uz"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-bright)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
