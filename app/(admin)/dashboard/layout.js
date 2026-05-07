import AdminSidebar from '@/components/layout/AdminSidebar';

export const metadata = {
  title: {
    default: 'Admin Dashboard',
    template: '%s | Admin SKL',
  },
};

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-grid">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
