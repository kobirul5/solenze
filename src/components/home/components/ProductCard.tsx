"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Product } from "../data/homeData";
import {
  CINEMATIC_EASE,
  DEFAULT_VIEWPORT,
  LUXURY_EASE,
} from "../motion/variants";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const delay = index * 0.1;

  return (
    <motion.article
      className="min-w-0"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={DEFAULT_VIEWPORT}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
    >
      <Link
        className="group relative block aspect-[0.82] overflow-hidden bg-[#141313]"
        href={`/coming-soon?piece=${product.id}`}
        aria-label={`View ${product.name}, ${product.price}`}
      >
        <motion.div
          className="relative h-full w-full"
          initial={{ scale: 1.07, opacity: 0.75 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={DEFAULT_VIEWPORT}
          transition={{ duration: 0.9, delay: delay + 0.04, ease: CINEMATIC_EASE }}
        >
          <Image
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 520px) 44vw, (max-width: 760px) 44vw, 24vw"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[34%] bg-gradient-to-t from-black/75 to-transparent" />
        <motion.span
          className="absolute bottom-3 right-3 z-[1] grid h-8 w-10 place-items-center border border-white/20 bg-[#12100f]/85 transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-[#b59a68] group-hover:bg-[#b59a68] group-hover:text-[#100e0b] min-[761px]:h-9 min-[761px]:w-12"
          aria-hidden="true"
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={DEFAULT_VIEWPORT}
          transition={{ duration: 0.5, delay: delay + 0.22, ease: LUXURY_EASE }}
        >
          <ArrowRight
            className="transition-transform duration-300 group-hover:translate-x-0.5"
            size={17}
            strokeWidth={1.5}
          />
        </motion.span>
      </Link>
      <motion.div
        className="flex flex-col items-start justify-between gap-2 pt-3.5 min-[521px]:flex-row"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={DEFAULT_VIEWPORT}
        transition={{ duration: 0.6, delay: delay + 0.18, ease: LUXURY_EASE }}
      >
        <div>
          <span className="block text-sm leading-[1.4] min-[761px]:text-[15px]">
            {product.name}
          </span>
          <span className="mt-1 block text-xs text-[#a7a29c] min-[761px]:text-[13px]">
            {product.collection}
          </span>
        </div>
        <span className="whitespace-nowrap text-sm text-[#e8e2d9] min-[761px]:text-[15px]">
          {product.price}
        </span>
      </motion.div>
    </motion.article>
  );
}
