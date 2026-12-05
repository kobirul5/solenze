"use client";

import { motion } from "motion/react";
import {
  DEFAULT_VIEWPORT,
  fadeUpItem,
  staggerContainer,
} from "../motion/variants";

interface SectionHeadingProps {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionHeading({
  id,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <motion.div
      className="mb-7 flex flex-col gap-4 min-[521px]:mb-10 min-[521px]:flex-row min-[521px]:items-start min-[521px]:justify-between min-[521px]:gap-8 min-[761px]:mb-12"
      variants={staggerContainer(0.1, 0)}
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
    >
      <motion.h2
        variants={fadeUpItem}
        className="m-0 font-[family-name:var(--font-cormorant)] [font-variant:small-caps] text-[36px] font-normal leading-[0.94] tracking-[0.01em] min-[521px]:text-[44px] min-[761px]:text-[52px] min-[1101px]:text-[60px]"
        id={id}
      >
        {title}
      </motion.h2>
      {(description || action) && (
        <div className="grid justify-items-start gap-3 min-[521px]:gap-4">
          {description && (
            <motion.p
              variants={fadeUpItem}
              className="m-0 max-w-[520px] text-[24px] leading-[1.4] text-[#cbc6bf] min-[521px]:max-w-[440px] min-[761px]:max-w-[540px]"
            >
              {description}
            </motion.p>
          )}
          {action && <motion.div variants={fadeUpItem}>{action}</motion.div>}
        </div>
      )}
    </motion.div>
  );
}
