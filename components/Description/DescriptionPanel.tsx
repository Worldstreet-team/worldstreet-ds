"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowsInIcon, ArrowsOutIcon, CodeIcon, XIcon } from "@phosphor-icons/react/ssr";
import { activeComponent } from "@/lib/components";
import { cn } from "@/lib/utils";
import CodeDrawer from "./CodeDrawer";
import DescriptionContent from "./DescriptionContent";
import InstallBar from "./InstallBar";
import ThemeToggle from "../ThemeToggle";
import Tooltip from "../Tooltip";
import { spring } from "@/lib/motion-tokens";

const PANEL_SHIFT = 600;

type DescriptionPanelProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export function DescriptionPanel({ open, setOpen }: DescriptionPanelProps) {
  const pathname = usePathname();
  const item = activeComponent(pathname);

  const [codeOpen, setCodeOpen] = useState(false);
  useEffect(() => {
    if (!open) setCodeOpen(false);
  }, [open]);

  const toggleCode = () => {
    if (codeOpen) {
      setCodeOpen(false);
    } else {
      setOpen(true);
      setCodeOpen(true);
    }
  };

  return (
    <div className="pointer-events-none absolute right-0 top-0 z-floating h-full">
      <div
        data-chrome
        className="pointer-events-auto absolute right-4 top-4 z-1 flex items-stretch"
      >
        {item?.registry && <InstallBar key={item.href} item={item} />}

        <div
          className={cn(
            "flex items-center gap-2 border border-line-subtle bg-muted p-2 shadow-overlay",
            item?.registry ? "rounded-r-lg border-l-0" : "rounded-lg",
          )}
        >
          <Tooltip label={open ? "Close description" : "Open description"}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close description" : "Open description"}
              className="cursor-pointer rounded-full bg-popover p-1"
            >
              {open ? (
                <ArrowsOutIcon weight="regular" className="size-icon-sm" />
              ) : (
                <ArrowsInIcon weight="regular" className="size-icon-sm" />
              )}
            </button>
          </Tooltip>

          {item?.registry && (
            <Tooltip label={codeOpen ? "Hide code" : "Get code"}>
              <button
                type="button"
                onClick={toggleCode}
                aria-label={codeOpen ? "Hide code" : "Get code"}
                className="cursor-pointer rounded-full bg-popover p-1"
              >
                {codeOpen ? (
                  <XIcon weight="regular" className="size-icon-sm" />
                ) : (
                  <CodeIcon weight="duotone" className="size-icon-sm" />
                )}
              </button>
            </Tooltip>
          )}

          <Tooltip label="Toggle theme" align="end">
            <ThemeToggle className="rounded-full p-1 bg-popover" />
          </Tooltip>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ x: open ? 0 : PANEL_SHIFT }}
        transition={spring.smooth}
        className="pointer-events-auto relative flex h-full w-144 flex-col overflow-hidden rounded-lg bg-card"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-1 h-12 bg-gradient-to-b from-card to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-12 bg-gradient-to-t from-card to-transparent" />

        <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto">
          <DescriptionContent item={item} className="p-8 pt-64" />
        </div>

        <CodeDrawer
          open={codeOpen}
          onClose={() => setCodeOpen(false)}
          item={item}
        />
      </motion.div>
    </div>
  );
}
