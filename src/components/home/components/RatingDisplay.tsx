"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { LUXURY_EASE, staggerContainer } from "../motion/variants";

const reviewers = [
  { src: "/avatars/reviewer-1.jpg", alt: "Solenzé customer" },
  { src: "/avatars/reviewer-2.jpg", alt: "Solenzé customer" },
  { src: "/avatars/reviewer-3.jpg", alt: "Solenzé customer" },
];

const avatarItem = {
  hidden: { opacity: 0, scale: 0.78, x: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.5, ease: LUXURY_EASE },
  },
};

export default function RatingDisplay() {
  return (
    <div
      className="grid gap-2 text-[#f5f1eb] min-[761px]:gap-[14px]"
      aria-label="Rated 4.5 out of 5 by customers"
    >
      <motion.div
        className="flex pl-0.5"
        aria-hidden="true"
        variants={staggerContainer(0.08, 0.45)}
        initial="hidden"
        animate="visible"
      >
        {reviewers.map((reviewer) => (
          <motion.div
            key={reviewer.src}
            variants={avatarItem}
            className="-ml-[5px] first:ml-0"
          >
            <Image
              className="h-[31px] w-[31px] rounded-full border-2 border-[#050505] object-cover min-[521px]:h-[37px] min-[521px]:w-[37px] min-[761px]:h-12 min-[761px]:w-12"
              src={reviewer.src}
              alt={reviewer.alt}
              width={48}
              height={48}
            />
          </motion.div>
        ))}
      </motion.div>
      <motion.div
        className="flex items-center gap-[7px] text-[15px] font-semibold min-[521px]:text-base"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.72, ease: LUXURY_EASE }}
      >
        <Star
          className="text-white"
          size={17}
          fill="currentColor"
          strokeWidth={1.2}
          aria-hidden="true"
        />
        <span>4.5</span>
      </motion.div>
      <motion.p
        className="-mt-1.5 m-0 text-xs text-[#a7a29c] min-[521px]:text-sm"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.82, ease: LUXURY_EASE }}
      >
        Product Review
      </motion.p>
    </div>
  );
}
