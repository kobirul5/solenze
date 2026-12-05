"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, UserRound, X } from "lucide-react";
import { navigation, products } from "@/components/home/data/homeData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchResults = query.trim()
    ? products.filter((product) => product.name.toLowerCase().includes(query.trim().toLowerCase()))
    : products;

  return (
    <header className="watch-nav">
      <div className="watch-shell watch-nav__inner">
        <Link className="watch-wordmark" href="/" aria-label="Solenzé home">SOLENZÉ</Link>
        <nav className="watch-nav__links" aria-label="Main navigation">
          {navigation.map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="watch-nav__actions">
          <button
            className="watch-icon-button"
            type="button"
            aria-label={searchOpen ? "Close product search" : "Search timepieces"}
            aria-expanded={searchOpen}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen((open) => !open);
            }}
          >
            {searchOpen ? <X size={16} strokeWidth={1.4} /> : <Search size={16} strokeWidth={1.4} />}
          </button>
          <Link className="watch-icon-button" href="/coming-soon" aria-label="Your account">
            <UserRound size={16} strokeWidth={1.4} />
          </Link>
          <button
            className="watch-icon-button watch-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen((open) => !open);
            }}
          >
            {menuOpen ? <X size={18} strokeWidth={1.4} /> : <Menu size={18} strokeWidth={1.4} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="watch-search-panel" role="search">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search timepieces"
            aria-label="Search timepieces"
            autoFocus
          />
          <ul className="watch-search-results">
            {searchResults.length ? searchResults.map((product) => (
              <li key={product.id}>
                <Link href={`/coming-soon?piece=${product.id}`} onClick={() => setSearchOpen(false)}>
                  <span>{product.name}</span><span>{product.price}</span>
                </Link>
              </li>
            )) : <li><p>No timepieces found.</p></li>}
          </ul>
        </div>
      )}

      {menuOpen && (
        <nav className="watch-mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}