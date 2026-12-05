import type { Variants } from "motion/react";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
export const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as const;

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.08,
} as const;

export const fadeUpItem: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: LUXURY_EASE,
    },
  },
};

export const staggerContainer = (
  staggerChildren = 0.08,
  delayChildren = 0
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});
