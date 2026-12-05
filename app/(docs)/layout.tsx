import SidebarShell from "@/components/Sidebar/SidebarShell";
import SiteHeader from "@/components/site/SiteHeader";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-svh flex-col overflow-hidden bg-card">
      <SiteHeader />
      <div className="min-h-0 flex-1 px-2 pb-2">
        <SidebarShell>{children}</SidebarShell>
      </div>
    </div>
  );
}
