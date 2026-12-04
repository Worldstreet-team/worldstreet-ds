"use client";

import { motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/motion-tokens";

const SPRING = spring.bouncy;

const STEP = 0.09;

const rise = {
  hidden: { y: 18, filter: "blur(4px)" },
  shown: { y: 0, filter: "blur(0px)" },
};

export default function HeroIntro({
  headline,
  sub,
  badge,
  children,
}: {
  headline: string;
  sub: React.ReactNode;
  badge?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  const step = (index: number) =>
    reduceMotion ? { duration: 0 } : { ...SPRING, delay: index * STEP };

  return (
    <>
      {badge && (
        <motion.div
          initial={reduceMotion ? false : rise.hidden}
          animate={rise.shown}
          transition={step(0)}
          className="mb-1"
        >
          {badge}
        </motion.div>
      )}

      <motion.h1
        initial={reduceMotion ? false : rise.hidden}
        animate={rise.shown}
        transition={step(badge ? 1 : 0)}
        className="max-w-4xl text-balance font-sans text-40 font-semibold tracking-tight text-black dark:text-white sm:text-48 md:text-60 lg:text-76"
      >
        {headline}
      </motion.h1>

      <motion.p
        initial={reduceMotion ? false : rise.hidden}
        animate={rise.shown}
        transition={step(badge ? 2 : 1)}
        className="max-w-xl font-medium text-fg-muted sm:text-20"
      >
        {sub}
      </motion.p>

      <motion.div
        initial={reduceMotion ? false : rise.hidden}
        animate={rise.shown}
        transition={step(badge ? 3 : 2)}
      >
        {children}
      </motion.div>
    </>
  );
}
