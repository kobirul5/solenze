"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, UserRound, X } from "lucide-react";
import { navigation, products } from "@/components/home/data/homeData";
import { LUXURY_EASE, staggerContainer } from "@/components/home/motion/variants";

const shell =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";
const wordmark =
  "w-fit font-[family-name:var(--font-cormorant)] text-[22px] font-semibold leading-none tracking-[0.015em] min-[761px]:text-2xl";
const iconButton =
  "inline-grid h-[34px] w-[34px] place-items-center border-0 bg-transparent text-[#f5f1eb] transition-colors duration-200 hover:text-[#b59a68]";

const navItem = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: LUXURY_EASE },
  },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchResults = query.trim()
    ? products.filter((product) =>
        product.name.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : products;

  return (
    <header className="relative z-20 h-16 border-b border-white/[0.055] min-[761px]:h-[76px]">
      <div
        className={`${shell} grid h-full grid-cols-[1fr_auto] items-center min-[761px]:grid-cols-3`}
      >
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
        >
          <Link className={wordmark} href="/" aria-label="Solenzé home">
            SOLENZÉ
          </Link>
        </motion.div>
        <motion.nav
          className="hidden items-center justify-center gap-[26px] min-[1101px]:gap-[42px] min-[761px]:flex"
          aria-label="Main navigation"
          variants={staggerContainer(0.06, 0.08)}
          initial="hidden"
          animate="visible"
        >
          {navigation.map((item, index) => (
            <motion.div
              key={item.label}
              variants={navItem}
              whileHover={{ y: -1 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
            >
              <Link
                className={`group relative inline-block py-1 text-xs tracking-[0.08em] text-[#b5b1ac] transition-colors duration-200 hover:text-[#f5f1eb] min-[1101px]:text-[13px] ${index === 0 ? "text-[#f5f1eb]" : ""}`}
                href={item.href}
              >
                {item.label}
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#b59a68]/80 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          ))}
        </motion.nav>
        <motion.div
          className="flex items-center justify-end gap-1.5 min-[761px]:gap-[18px]"
          variants={staggerContainer(0.06, 0.2)}
          initial="hidden"
          animate="visible"
        >
          <motion.button
            variants={navItem}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className={iconButton}
            type="button"
            aria-label={
              searchOpen ? "Close product search" : "Search timepieces"
            }
            aria-expanded={searchOpen}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen((open) => !open);
            }}
          >
            {searchOpen ? (
              <X size={16} strokeWidth={1.4} />
            ) : (
              <Search size={16} strokeWidth={1.4} />
            )}
          </motion.button>
          <motion.div
            variants={navItem}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            <Link
              className={iconButton}
              href="/coming-soon"
              aria-label="Your account"
            >
              <UserRound size={16} strokeWidth={1.4} />
            </Link>
          </motion.div>
          <motion.button
            variants={navItem}
            whileTap={{ scale: 0.94 }}
            className={`${iconButton} min-[761px]:hidden`}
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen((open) => !open);
            }}
          >
            {menuOpen ? (
              <X size={18} strokeWidth={1.4} />
            ) : (
              <Menu size={18} strokeWidth={1.4} />
            )}
          </motion.button>
        </motion.div>
      </div>
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="absolute right-5 top-full z-30 w-[min(360px,calc(100vw-40px))] border border-[#f5f1eb]/[0.16] bg-[#000000] p-[18px] shadow-[0_18px_48px_rgba(0,0,0,0.42)] min-[761px]:right-[max(64px,calc((100vw-1440px)/2))]"
            role="search"
          >
            <input
              className="w-full border-0 border-b border-[#f5f1eb]/[0.16] bg-transparent px-0.5 py-3 text-[13px] text-[#f5f1eb] outline-none"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search timepieces"
              aria-label="Search timepieces"
              autoFocus
            />
            <ul className="mt-3 grid list-none gap-0.5 p-0">
              {searchResults.length ? (
                searchResults.map((product) => (
                  <li key={product.id}>
                    <Link
                      className="flex justify-between gap-5 px-0.5 py-2 text-xs text-[#a7a29c] transition-colors hover:text-[#f5f1eb]"
                      href={`/coming-soon?piece=${product.id}`}
                      onClick={() => setSearchOpen(false)}
                    >
                      <span>{product.name}</span>
                      <span>{product.price}</span>
                    </Link>
                  </li>
                ))
              ) : (
                <li>
                  <p className="m-0 px-0.5 py-2 text-xs text-[#a7a29c]">
                    No timepieces found.
                  </p>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="absolute inset-x-0 top-full grid gap-0 border-b border-[#f5f1eb]/[0.16] bg-[#000000] px-5 pb-3.5 pt-1.5 min-[761px]:hidden"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) => (
              <Link
                className="border-b border-white/[0.07] py-3.5 text-xs tracking-[0.08em] text-[#b5b1ac] transition-colors hover:text-[#f5f1eb]"
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
