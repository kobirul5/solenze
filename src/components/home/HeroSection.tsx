"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import CTAButton from "./components/CTAButton";
import RatingDisplay from "./components/RatingDisplay";
import { CINEMATIC_EASE, LUXURY_EASE } from "./motion/variants";

const shell =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[521px]:w-[calc(100%-4rem)] min-[1101px]:w-[calc(100%-8rem)]";
const serif = "font-[family-name:var(--font-cormorant)] font-normal";

const headingLines = [
  { text: "Timeless", className: "block" },
  { text: "Elegance,", className: "block" },
  { text: "Redefined.", className: "block text-[#aaa59f]" },
];

const heroSlides = [
  {
    id: 0,
    dotColor: "bg-[#e05232]",
    filterClass: "",
    alt: "Gold-dial mechanical watch with a brown leather strap",
  },
  {
    id: 1,
    dotColor: "bg-[#77712e]",
    filterClass: "sepia-[0.22] contrast-[1.03] brightness-[0.98]",
    alt: "Warm olive-gold edition mechanical watch with a brown leather strap",
  },
  {
    id: 2,
    dotColor: "bg-[#752d31]",
    filterClass: "hue-rotate-[-14deg] saturate-[1.1] contrast-[1.04]",
    alt: "Rose-bronze edition mechanical watch with a dark leather strap",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const currentSlide = heroSlides[activeSlide];

  return (
    <section
      className={`${shell} grid grid-cols-1 items-center gap-8 py-10 min-[640px]:min-h-150 min-[640px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,0.65fr)] min-[640px]:gap-5 min-[640px]:py-8 min-[1101px]:min-h-[740px] min-[1101px]:gap-7`}
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="z-[2] min-[640px]:py-9">
        <h1
          className={`${serif} [font-variant:small-caps] text-[56px] leading-[0.9] tracking-tight min-[640px]:text-[52px] min-[1101px]:text-[80px]`}
          id="hero-title"
        >
          {headingLines.map((line, index) => (
            <span key={line.text} className="block overflow-hidden">
              <motion.span
                className={line.className}
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: "0%" }}
                transition={{
                  duration: 0.8,
                  delay: 0.08 + index * 0.11,
                  ease: CINEMATIC_EASE,
                }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="my-5 max-w-95 text-[24px] leading-[1.4] text-[#c1bdb7] min-[640px]:my-[22px_20px] min-[640px]:max-w-85 min-[1101px]:max-w-[400px]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: LUXURY_EASE }}
        >
          Discover handcrafted luxury watches that blend tradition with
          innovation.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: LUXURY_EASE }}
        >
          <CTAButton href="#timepieces">Buy now</CTAButton>
        </motion.div>
      </div>

      <div className="relative mx-auto h-150 w-full max-w-120 overflow-hidden [perspective:1200px] min-[640px]:h-145 min-[640px]:max-w-none min-[1101px]:h-175">
        <motion.div
          className="relative h-full w-full"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.9, rotateY: -12, rotateX: 4, y: 16 }
          }
          animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0, y: 0 }}
          transition={{ duration: 1.05, delay: 0.14, ease: CINEMATIC_EASE }}
        >
          <motion.div
            className="relative h-full w-full"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -7, 0],
                    rotateZ: [0, 0.45, 0],
                  }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 6.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                className="relative h-full w-full"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, rotateY: 8 }
                }
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.03, rotateY: -8 }
                }
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
              >
                <Image
                  className={`object-contain object-center ${currentSlide.filterClass}`}
                  src="/hero/watch.png"
                  alt={currentSlide.alt}
                  fill
                  priority
                  sizes="(max-width: 639px) 90vw, 36vw"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#000000_0%,transparent_18%,transparent_82%,#000000_100%)]"
          aria-hidden="true"
        />
        <motion.div
          className="absolute inset-x-0 bottom-2 z-[2] flex items-center justify-center gap-2"
          role="group"
          aria-label="Featured watch slides"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: LUXURY_EASE }}
        >
          {heroSlides.map((slide, index) => {
            const isActive = index === activeSlide;
            return (
              <motion.button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                className="relative grid h-[27px] w-[27px] cursor-pointer place-items-center rounded-full bg-[#292726] transition-colors"
                aria-label={`Slide ${index + 1} of 3`}
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-slide-ring"
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#b59a68]/70"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  />
                )}
                <motion.span
                  animate={{ scale: isActive ? 1.15 : 0.9 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className={`h-2 w-2 rounded-full ${slide.dotColor}`}
                />
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <aside
        className="mx-auto grid w-full max-w-[300px] grid-cols-[minmax(0,1fr)_120px] items-center gap-5 min-[640px]:mx-0 min-[640px]:grid-cols-1 min-[640px]:gap-[72px] min-[640px]:pt-[23px]"
        aria-label="Customer story and reviews"
      >
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: CINEMATIC_EASE }}
        >
          <Link
            className="group relative block aspect-[4/3] overflow-hidden rounded-md bg-[#111] min-[640px]:w-full"
            href="#story"
            aria-label="Discover the Solenzé story"
          >
            <Image
              className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
              src="/watches/preview-watch.jpg"
              alt="Black-dial Solenzé timepiece in dramatic light"
              fill
              sizes="(max-width: 639px) 48vw, 24vw"
            />
            <span
              className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/85 bg-white/95 text-[#171615] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#b59a68]"
              aria-hidden="true"
            >
              <Play size={16} fill="currentColor" strokeWidth={1.3} />
            </span>
          </Link>
        </motion.div>
        <RatingDisplay />
      </aside>
    </section>
  );
}
