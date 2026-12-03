"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { CaretUpDownIcon, XIcon } from "@phosphor-icons/react/ssr";
import {
  installCommand,
  PACKAGE_MANAGERS,
  type ComponentItem,
  type PackageManager,
} from "@/lib/components";
import { cn } from "@/lib/utils";
import CopyButton from "../CopyButton";
import { duration, ease } from "@/lib/motion-tokens";

const EASE = ease.standard;

// closing reads as one gesture: the text blurs away first, then the bar folds shut behind it
const barVariants: Variants = {
  hidden: {
    width: 0,
    transition: { width: { duration: duration.standard, ease: EASE, delay: 0.11 } },
  },
  shown: {
    width: "auto",
    transition: { width: { duration: duration.slow, ease: EASE }, delayChildren: 0.06 },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    filter: "blur(4px)",
    transition: { duration: duration.fast, ease: ease.exit },
  },
  shown: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: duration.standard, ease: ease.standard },
  },
};

export default function InstallBar({ item }: { item: ComponentItem }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pm, setPm] = useState<PackageManager>("npm");
  // the width animation needs overflow-hidden, which would clip the pm menu, so it lifts once settled
  const [clip, setClip] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (ref.current?.contains(event.target as Node)) return;
      setMenuOpen(false);
      setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        return;
      }
      setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, menuOpen]);

  const command = installCommand(item, pm);
  if (!command) return null;

  const suffix = `/${item.registry}`;
  const prefix = command.slice(0, -suffix.length);

  const instant = { duration: 0 };

  // opening: Install leaves, then the cross lands. closing: the cross blurs off, the bar
  // folds shut, and only then does Install come back, so the three read as one sequence.
  const installTransition = reduceMotion
    ? instant
    : open
      ? { duration: duration.fast, ease: ease.exit }
      : { duration: duration.fast, delay: 0.14, ease: ease.standard };

  const crossTransition = reduceMotion
    ? instant
    : open
      ? { duration: duration.fast, delay: 0.06, ease: ease.standard }
      : { duration: duration.fast, ease: ease.exit };

  const toggle = () => {
    setMenuOpen(false);
    setOpen((v) => !v);
  };

  return (
    <div
      ref={ref}
      className="flex items-center rounded-l-lg border border-r-0 border-line-subtle bg-muted p-2 shadow-overlay"
    >
      <motion.button
        layout={reduceMotion ? false : "size"}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Close install command" : "Show install command"}
        transition={{
          layout: { duration: duration.standard, ease: EASE, delay: open ? 0 : 0.1 },
        }}
        className="flex h-control-sm shrink-0 cursor-pointer items-center justify-center rounded-pill bg-popover px-control-x-sm text-12 font-medium"
      >
        {/* an invisible copy of the active label sizes the pill, so layout can animate the width while both labels crossfade in place */}
        <span aria-hidden className="grid place-items-center">
          <span className="invisible col-start-1 row-start-1">
            {open ? <XIcon weight="regular" className="size-glyph-sm" /> : "Install"}
          </span>
          <motion.span
            className="col-start-1 row-start-1"
            animate={{
              opacity: open ? 0 : 1,
              filter: open ? "blur(2.5px)" : "blur(0px)",
            }}
            transition={installTransition}
          >
            Install
          </motion.span>
          <motion.span
            className="col-start-1 row-start-1"
            animate={{
              opacity: open ? 1 : 0,
              filter: open ? "blur(0px)" : "blur(2.5px)",
            }}
            transition={crossTransition}
          >
            <XIcon weight="regular" className="size-glyph-sm" />
          </motion.span>
        </span>
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            variants={barVariants}
            initial="hidden"
            animate="shown"
            exit="hidden"
            onAnimationStart={() => setClip(true)}
            onAnimationComplete={() => setClip(false)}
            className={clip ? "overflow-hidden" : "overflow-visible"}
          >
            <motion.div
              variants={reduceMotion ? undefined : contentVariants}
              className="flex w-max items-center gap-3 whitespace-nowrap pl-2 pr-1"
            >
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-expanded={menuOpen}
                  aria-label="Change package manager"
                  className="flex h-control-sm cursor-pointer items-center gap-2 rounded-control bg-popover px-2 text-12 font-medium"
                >
                  {pm}
                  <CaretUpDownIcon weight="bold" className="size-glyph-xs text-fg-muted" />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: duration.fast, ease: ease.standard }}
                      className="absolute left-0 top-full z-popover mt-2 rounded-sm bg-popover p-1 shadow-overlay inset-ring inset-ring-line-subtle"
                    >
                      {PACKAGE_MANAGERS.map((manager) => (
                        <li key={manager}>
                          <button
                            type="button"
                            onClick={() => {
                              setPm(manager);
                              setMenuOpen(false);
                            }}
                            className={cn(
                              "w-full cursor-pointer rounded-xs px-2 py-1 text-left text-12 font-medium transition-colors",
                              pm === manager
                                ? "text-foreground"
                                : "text-fg-muted hover:text-fg",
                            )}
                          >
                            {manager}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <span aria-hidden className="h-4 w-px bg-foreground/12" />

              <code className="max-w-[34vw] truncate font-mono text-12 tracking-tight text-fg-muted">
                {prefix}
                <span className="font-semibold text-foreground">{suffix}</span>
              </code>

              <CopyButton value={command} label="Copy command" title="" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
