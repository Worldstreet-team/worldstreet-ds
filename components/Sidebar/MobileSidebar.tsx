"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SidebarNav from "./SidebarNav";
import SidebarHeader from "./SidebarHeader";
import SidebarScroll from "./SidebarScroll";
import { ClosedIcon, OpenIcon } from "./icons";
import { CommandMenuTrigger } from "../CommandMenuTrigger";
import { duration, ease, spring } from "@/lib/motion-tokens";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* one layer above its own drawer, so the same button can close it */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close sidebar" : "Open sidebar"}
        className="absolute left-4 top-4 z-popover cursor-pointer rounded-sm bg-[#F4F4F9] p-2 dark:bg-popover"
      >
        {open ? <OpenIcon /> : <ClosedIcon />}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.standard, ease: ease.standard }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-overlay touch-none bg-scrim backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={spring.smooth}
              className="fixed inset-y-0 left-0 z-overlay flex w-72 flex-col rounded-r-2xl border-r border-line-subtle bg-popover shadow-modal p-4 pl-6"
            >
              <div className="mt-20 flex items-center justify-between gap-3">
                <SidebarHeader onNavigate={() => setOpen(false)} />
                <CommandMenuTrigger onClick={() => setOpen(false)} />
              </div>
              <SidebarScroll className="mt-4 min-h-0 flex-1">
                <SidebarNav onNavigate={() => setOpen(false)} />
              </SidebarScroll>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
