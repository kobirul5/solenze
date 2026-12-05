"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import CTAButton from "./components/CTAButton";
import {
  CINEMATIC_EASE,
  DEFAULT_VIEWPORT,
  LUXURY_EASE,
} from "./motion/variants";

const shell =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";

export default function CraftsmanshipSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className={`${shell} grid grid-cols-1 items-stretch gap-8 overflow-hidden py-[48px_56px] min-[521px]:grid-cols-2 min-[521px]:gap-8 min-[521px]:py-[64px_76px] min-[761px]:gap-14 min-[1101px]:gap-[88px] min-[1101px]:py-[96px_112px]`}
      id="craftsmanship"
      aria-labelledby="craftsmanship-title"
    >
      <motion.div
        className="group relative min-h-[360px] overflow-hidden bg-[#151413] min-[521px]:min-h-[420px] min-[761px]:min-h-[500px] min-[1101px]:min-h-[560px]"
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.85 }
        }
        whileInView={
          shouldReduceMotion
            ? { opacity: 1 }
            : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
        }
        viewport={DEFAULT_VIEWPORT}
        transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: shouldReduceMotion ? 1 : 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={DEFAULT_VIEWPORT}
          transition={{ duration: 1.15, ease: CINEMATIC_EASE }}
        >
          <Image
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            src="/craft/1.png"
            alt="Skeleton-dial gold mechanical watch worn on a gentleman's wrist"
            fill
            sizes="(max-width: 520px) 100vw, 48vw"
          />
        </motion.div>
      </motion.div>

      <div className="flex flex-col justify-between gap-8">
        <div>
          <motion.h2
            className="mb-4 mt-0 font-[family-name:var(--font-cormorant)] [font-variant:small-caps] text-[36px] font-normal leading-[0.94] tracking-[0.01em] text-[#f5f1eb] min-[521px]:text-[44px] min-[761px]:mb-5 min-[761px]:text-[52px] min-[1101px]:text-[60px]"
            id="craftsmanship-title"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 22, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.8, delay: 0.16, ease: LUXURY_EASE }}
          >
            Craftsmanship
            <br />
            Beyond Time
          </motion.h2>
          <motion.p
            className="m-0 max-w-[560px] text-[24px] leading-[1.45] text-[#c3beb7]"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 22, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.8, delay: 0.26, ease: LUXURY_EASE }}
          >
            Every timepiece is meticulously designed with Swiss precision and
            modern artistry. Our watches are more than accessories—they are
            legacies.
          </motion.p>
        </div>

        <div className="flex flex-col gap-5 min-[761px]:flex-row min-[761px]:items-end min-[761px]:justify-between min-[761px]:gap-6">
          <motion.div
            className="group relative aspect-[5/4] w-full max-w-[270px] overflow-hidden bg-[#161514] min-[521px]:max-w-[250px] min-[761px]:w-[250px] min-[1101px]:w-[280px] min-[1101px]:max-w-[280px]"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.85 }
            }
            whileInView={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
            }
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.9, delay: 0.34, ease: CINEMATIC_EASE }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: shouldReduceMotion ? 1 : 1.07 }}
              whileInView={{ scale: 1 }}
              viewport={DEFAULT_VIEWPORT}
              transition={{
                duration: 1.05,
                delay: 0.34,
                ease: CINEMATIC_EASE,
              }}
            >
              <Image
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                src="/craft/2.png"
                alt="Close-up of a blue Roman-numeral dial mechanical watch"
                fill
                sizes="(max-width: 520px) 75vw, 280px"
              />
            </motion.div>
          </motion.div>
          <motion.div
            className="shrink-0"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.46, ease: LUXURY_EASE }}
          >
            <CTAButton href="/coming-soon">Learn more</CTAButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
