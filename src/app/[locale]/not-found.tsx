import { Link } from '@/i18n/navigation';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[var(--color-background)] text-[var(--color-text)]">
      <h1 className="text-8xl font-bold text-[var(--color-primary)]">404</h1>
      <p className="text-xl text-[var(--color-text-muted)]">Page not found</p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-medium hover:opacity-90 transition-opacity"
      >
        Go Home
      </Link>
    </div>
  );
}
