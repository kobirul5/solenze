import Link from "next/link";
import { AtSign, Camera, Play } from "lucide-react";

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
      { label: "Our story", href: "#story" },
      { label: "Craftsmanship", href: "#craftsmanship" },
      { label: "Careers", href: "/coming-soon" },
      { label: "Press & media", href: "/coming-soon" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/coming-soon" },
      { label: "Terms & conditions", href: "/coming-soon" },
      { label: "Cookie policy", href: "/coming-soon" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="watch-footer" id="contact">
      <div className="watch-shell watch-footer__top">
        <div className="watch-footer__brand">
          <Link className="watch-wordmark" href="/">SOLENZÉ</Link>
          <div className="watch-footer__socials" aria-label="Social media">
            <Link href="mailto:hello@solenze.example" aria-label="Email Solenzé"><AtSign size={16} /></Link>
            <Link href="/coming-soon" aria-label="Instagram"><Camera size={16} /></Link>
            <Link href="/coming-soon" aria-label="Video"><Play size={16} /></Link>
          </div>
        </div>
        {columns.map((column) => (
          <div className="watch-footer__column" key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}><Link href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="watch-shell watch-footer__bottom">
        <span>© 2026 Solenzé. All rights reserved.</span>
        <Link href="mailto:hello@solenze.example">Contact atelier</Link>
      </div>
      <div className="watch-footer__watermark" aria-hidden="true">SOLENZÉ</div>
    </footer>
  );
}