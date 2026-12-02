import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getUserId, isAdmin } from '@/lib/auth';

const links = [
  ['/admin', 'Overview'],
  ['/admin/orders', 'Orders'],
  ['/admin/bookings', 'Bookings'],
  ['/admin/quotes', 'Quotes'],
  ['/admin/reservations', 'Reservations'],
  ['/admin/payments', 'Payments'],
  ['/admin/users', 'Users'],
  ['/admin/messages', 'Messages']
] as const;

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Real check (middleware only checks "logged in"): must be an admin.
  const userId = await getUserId();
  if (!userId) redirect('/login?next=/admin');
  if (!(await isAdmin(userId))) {
    return (
      <main className="container-content py-24 text-center">
        <h1 className="font-display text-display-md">Admins only.</h1>
        <p className="mt-3 text-sm text-savanna/70">Your account does not have admin access.</p>
        <Link href="/" className="btn-secondary mt-6 inline-flex">Back to site</Link>
      </main>
    );
  }
  return (
    <div className="min-h-screen bg-bone text-savanna">
      <header className="border-b border-savanna/10 bg-surface/60">
        <div className="container-content flex flex-wrap items-center gap-x-5 gap-y-2 py-3">
          <Link href="/" className="font-display text-lg font-semibold">Lilland Admin</Link>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="text-savanna/70 hover:text-gold">{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="container-content py-8">{children}</main>
    </div>
  );
}
