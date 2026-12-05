"use client";

import { motion } from "motion/react";
import CollectionCard from "./components/CollectionCard";
import { collections } from "./data/homeData";
import {
  DEFAULT_VIEWPORT,
  LUXURY_EASE,
  fadeUpItem,
  staggerContainer,
} from "./motion/variants";

const shell =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";

export default function SignatureCollections() {
  return (
    <section
      className={`${shell} py-[44px_56px] min-[521px]:py-[64px_84px]`}
      id="collections"
      aria-labelledby="collections-title"
    >
      <motion.div
        className="mb-7 grid grid-cols-1 gap-3 min-[521px]:mb-10 min-[521px]:grid-cols-3 min-[521px]:items-start min-[521px]:gap-3 min-[761px]:mb-12 min-[761px]:gap-4"
        variants={staggerContainer(0.12, 0)}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
      >
        <motion.h2
          variants={fadeUpItem}
          className="m-0 font-[family-name:var(--font-cormorant)] [font-variant:small-caps] text-[36px] font-normal leading-[0.94] tracking-[0.01em] text-[#f5f1eb] min-[521px]:col-span-2 min-[521px]:text-[44px] min-[761px]:text-[52px] min-[1101px]:text-[60px]"
          id="collections-title"
        >
          Our Signature
          <br />
          Collections
        </motion.h2>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.75, ease: LUXURY_EASE },
            },
          }}
          className="m-0 max-w-[420px] text-[24px] leading-[1.4] text-[#cbc6bf] min-[521px]:col-start-3 min-[521px]:pt-1.5"
        >
          Timeless craftsmanship, designed for every style.
        </motion.p>
      </motion.div>
      <div
        className="grid grid-cols-2 gap-2.5 min-[521px]:grid-cols-3 min-[521px]:grid-rows-2 min-[521px]:gap-3 min-[761px]:gap-4"
        aria-labelledby="collections-title"
      >
        {collections.map((collection, index) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
