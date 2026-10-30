import AdminSidebar from "../adminComponents/AdminSidebar";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-5rem)] grid-cols-[240px_1fr] ">
      <aside className="border-r border-border bg-background p-4">
        <AdminSidebar />
      </aside>

      <main className="min-w-0 p-6">
        {children}
      </main>
    </div>
  );
}