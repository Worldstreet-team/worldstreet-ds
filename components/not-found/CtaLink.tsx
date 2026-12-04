"use client";

import Link from "next/link";
import { Squircle } from "@squircle-js/react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion-tokens";

const SPRING = spring.bouncy;

export default function CtaLink({
  href,
  label,
  primary,
}: {
  href: string;
  label: string;
  primary?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { scale: 1.04 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={SPRING}
    >
      <Squircle asChild cornerRadius={16} cornerSmoothing={1}>
        <Link
          href={href}
          className={cn(
            "flex h-12 items-center px-6 font-sans text-14 font-semibold transition-colors duration-fast ease-standard",
            primary
              ? "bg-brand text-brand-foreground hover:bg-[#E5A900]"
              : "bg-neutral-900 text-white hover:bg-neutral-800",
          )}
        >
          {label}
        </Link>
      </Squircle>
    </motion.div>
  );
}
