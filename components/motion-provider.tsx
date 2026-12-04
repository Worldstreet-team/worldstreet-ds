"use client";

import { MotionConfig } from "motion/react";

// javascript animation follows the system's reduced-motion setting, like the css rule does
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
