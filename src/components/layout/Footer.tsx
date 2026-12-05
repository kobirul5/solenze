"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  DEFAULT_VIEWPORT,
  LUXURY_EASE,
  staggerContainer,
} from "@/components/home/motion/variants";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Classic Collection", href: "#collections" },
      { label: "Modern Collection", href: "#collections" },
      { label: "Limited Edition", href: "#collections" },
      { label: "Women Collection", href: "#collections" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "#story" },
      { label: "Craftsmanship", href: "#craftsmanship" },
      { label: "Careers", href: "/careers" },
      { label: "Press & Media", href: "/press" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const shell =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";

const socialIconItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: LUXURY_EASE },
  },
};

export default function Footer() {
  return (
    <motion.footer
      className="relative overflow-hidden bg-[#000000] pt-14 min-[761px]:pt-20"
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
    >
      <div
        className={`${shell} relative z-[1] grid grid-cols-2 gap-x-6 gap-y-10 min-[521px]:grid-cols-3 min-[761px]:grid-cols-[1.5fr_repeat(3,minmax(0,0.65fr))] min-[761px]:gap-10`}
      >
        <div className="col-span-2 min-[521px]:col-span-full min-[761px]:col-span-1">
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: LUXURY_EASE },
              },
            }}
          >
            <Link
              className="inline-block w-fit font-[family-name:var(--font-cormorant)] text-[38px] font-semibold leading-none tracking-[0.02em] text-[#f5f1eb] min-[761px]:text-[44px]"
              href="/"
            >
              SOLENZÉ
            </Link>
          </motion.div>
          <motion.div
            className="mt-8 flex items-center gap-6 text-[#f5f1eb]"
            aria-label="Social media"
            variants={staggerContainer(0.06, 0.14)}
          >
            <motion.div
              variants={socialIconItem}
              whileHover={{ y: -2, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
            >
              <Link
                className="grid h-7 w-7 place-items-center transition-colors hover:text-[#b59a68]"
                href="/social/facebook"
                aria-label="Facebook"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </Link>
            </motion.div>
            <motion.div
              variants={socialIconItem}
              whileHover={{ y: -2, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
            >
              <Link
                className="grid h-7 w-7 place-items-center transition-colors hover:text-[#b59a68]"
                href="/social/instagram"
                aria-label="Instagram"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </Link>
            </motion.div>
            <motion.div
              variants={socialIconItem}
              whileHover={{ y: -2, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
            >
              <Link
                className="grid h-7 w-7 place-items-center transition-colors hover:text-[#b59a68]"
                href="/social/youtube"
                aria-label="YouTube"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15.25V8.75L15.65 12 10 15.25z" />
                </svg>
              </Link>
            </motion.div>
            <motion.div
              variants={socialIconItem}
              whileHover={{ y: -2, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
            >
              <Link
                className="grid h-7 w-7 place-items-center transition-colors hover:text-[#b59a68]"
                href="/social/twitter"
                aria-label="Twitter"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.07a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 22.46 6z" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {columns.map((column, colIndex) => (
          <motion.div
            key={column.title}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.65,
                  delay: 0.22 + colIndex * 0.1,
                  ease: LUXURY_EASE,
                },
              },
            }}
          >
            <h3 className="mb-5 mt-1 text-[15px] font-medium text-[#f4f0e9] min-[761px]:text-[17px]">
              {column.title}
            </h3>
            <ul className="m-0 grid list-none gap-3.5 p-0">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    className="inline-block text-[13px] text-[#b5b0a8] transition-all duration-200 hover:translate-x-0.5 hover:text-[#f5f1eb] min-[761px]:text-[14px]"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="pointer-events-none mt-10 select-none text-center font-[family-name:var(--font-cormorant)] text-[22vw] font-semibold leading-[0.82] tracking-[0.02em] text-white/[0.08] min-[761px]:mt-14"
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1.0, delay: 0.42, ease: LUXURY_EASE },
          },
        }}
      >
        SOLENZÉ
      </motion.div>
    </motion.footer>
  );
}
