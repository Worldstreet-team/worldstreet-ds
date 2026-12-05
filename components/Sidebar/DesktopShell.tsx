"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import SideNav from "../site/SideNav";
import { activeComponent } from "@/lib/components";
import { DescriptionPanel } from "../Description/DescriptionPanel";
import { spring } from "@/lib/motion-tokens";

const INFO_SPACE = 576;

export default function DesktopShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const item = activeComponent(usePathname());
  const [infoOpen, setInfoOpen] = useState(false);

  // ?record hides the floating controls so a demo can be screen recorded clean
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("record")) return;
    document.documentElement.dataset.record = "";
    return () => {
      delete document.documentElement.dataset.record;
    };
  }, []);

  return (
    <div className="relative flex h-full gap-2">
      <SideNav className="w-sidebar shrink-0" />
      {item && <DescriptionPanel open={infoOpen} setOpen={setInfoOpen} />}

      <motion.div
        initial={false}
        animate={{ paddingRight: item && infoOpen ? INFO_SPACE : 0 }}
        transition={spring.smooth}
        className="h-full min-w-0 flex-1"
      >
        <div
          id="content"
          tabIndex={-1}
          className="relative z-0 h-full rounded-3xl bg-background p-4"
          style={{ cornerShape: "squircle" } as React.CSSProperties}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
