"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretDownIcon } from "@phosphor-icons/react/ssr";
import PanelCode from "./PanelCode";
import { fetchSource, SOURCE_LOADING } from "./fetchSource";
import { duration, ease, spring } from "@/lib/motion-tokens";

export default function SourceSection({ registry }: { registry: string }) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState<string | null>(null);

  const toggle = async () => {
    const next = !open;
    setOpen(next);
    if (!next || code) return;
    setCode(SOURCE_LOADING);
    setCode(await fetchSource(registry));
  };

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex items-center justify-between gap-3 text-left"
      >
        <span className="text-14 font-medium">
          {open ? "Hide source" : "View source"}
        </span>
        <motion.span
          initial={false}
          animate={{ rotate: open ? 180 : 0 }}
          transition={spring.smooth}
          className="text-fg-muted"
        >
          <CaretDownIcon weight="regular" className="size-icon-sm" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.standard, ease: ease.standard }}
            className="overflow-hidden"
          >
            <PanelCode
              code={code ?? SOURCE_LOADING}
              showLineNumbers
              className="mt-4 max-h-[70svh]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
