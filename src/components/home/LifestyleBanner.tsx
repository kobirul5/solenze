"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  CINEMATIC_EASE,
  DEFAULT_VIEWPORT,
  LUXURY_EASE,
} from "./motion/variants";

const serif = "font-[family-name:var(--font-cormorant)] font-normal";

export default function LifestyleBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 761px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion || !isDesktop ? ["0%", "0%"] : ["-5%", "5%"],
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[390px] items-end overflow-hidden bg-[#111] py-[34px] min-[521px]:min-h-[520px] min-[521px]:py-[58px]"
      id="story"
      aria-labelledby="story-title"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.7 }
        }
        whileInView={
          shouldReduceMotion
            ? { opacity: 1 }
            : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
        }
        viewport={DEFAULT_VIEWPORT}
        transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
      >
        <motion.div
          className="relative h-full w-full will-change-transform"
          style={{
            y: parallaxY,
            scale: shouldReduceMotion || !isDesktop ? 1 : 1.12,
          }}
        >
          <Image
            className="object-cover object-[center_44%]"
            src="/watches/lifestyle.png"
            alt="A gentleman in a tailored suit wearing a classic wristwatch"
            fill
            sizes="100vw"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,0,0,0.78),rgba(0,0,0,0.12)_65%),linear-gradient(90deg,rgba(0,0,0,0.2),transparent_70%)]" />
      <div className="mx-auto flex w-[calc(100%-2.5rem)] flex-col items-start justify-between gap-5 overflow-hidden min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)] min-[1440px]:max-w-[1440px] min-[761px]:flex-row min-[761px]:items-end min-[761px]:gap-9">
        <motion.h2
          className={`${serif} [font-variant:small-caps] m-0 max-w-[460px] text-[36px] leading-[0.94] tracking-[0.01em] min-[521px]:text-[44px] min-[761px]:text-[52px] min-[1101px]:text-[58px]`}
          id="story-title"
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={DEFAULT_VIEWPORT}
          transition={{ duration: 0.85, delay: 0.16, ease: LUXURY_EASE }}
        >
          Where Time
          <br />
          Becomes Style
        </motion.h2>
        <motion.p
          className="m-0 max-w-[600px] text-[24px] leading-[1.45] text-[#e0dcd6] min-[761px]:max-w-[640px]"
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={DEFAULT_VIEWPORT}
          transition={{ duration: 0.85, delay: 0.26, ease: LUXURY_EASE }}
        >
          From power meetings to midnight soirées, discover pieces crafted to
          accompany your finest hours.{" "}
          <Link
            className="text-[#f5f1eb] underline decoration-[#b59a68] underline-offset-4 transition-colors hover:text-[#b59a68]"
            href="#craftsmanship"
          >
            Our story <span aria-hidden="true">→</span>
          </Link>
        </motion.p>
      </div>
    </section>
  );
}
