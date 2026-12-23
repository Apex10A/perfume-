"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);

/**
 * - LazyMotion: components use the lightweight `m.*` and the animation
 *   features load after hydration (smaller initial bundle, less blocking
 *   time). `strict` throws if a full `motion.*` component sneaks back in.
 * - MotionConfig: respects the OS "reduce motion" setting everywhere.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
