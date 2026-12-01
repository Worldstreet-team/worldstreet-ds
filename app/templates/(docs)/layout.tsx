import SidebarShell from "@/components/Sidebar/SidebarShell";

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen overflow-hidden p-2 bg-card">
      <SidebarShell>{children}</SidebarShell>
    </div>
  );
}
