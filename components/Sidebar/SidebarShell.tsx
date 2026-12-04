"use client";

import { useIsMobile } from "@/lib/use-media-query";
import DesktopShell from "./DesktopShell";
import MobileShell from "./MobileShell";
import { PreviewControlsProvider } from "../preview/PreviewControls";
import { SkipLink } from "@/components/SkipLink";

export default function SidebarShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useIsMobile();

  return (
    <PreviewControlsProvider>
      <SkipLink />
      {isMobile ? (
        <MobileShell>{children}</MobileShell>
      ) : (
        <DesktopShell>{children}</DesktopShell>
      )}
    </PreviewControlsProvider>
  );
}
