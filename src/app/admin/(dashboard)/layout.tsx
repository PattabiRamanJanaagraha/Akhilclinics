import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/AdminShell';
import { getAdminSessionFromServerCookies } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSessionFromServerCookies();
  if (!session) {
    redirect('/admin/login');
  }

  return (
    <AdminShell
      user={{
        full_name: session.full_name,
        email: session.email,
        role: session.role,
      }}
    >
      {children}
    </AdminShell>
  );
}
