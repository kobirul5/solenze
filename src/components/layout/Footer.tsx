import Link from "next/link";
import { AtSign, Camera, Play } from "lucide-react";

const columns = [
  { title: "Shop", links: [{ label: "Classic Collection", href: "#collections" }, { label: "Modern Collection", href: "#collections" }, { label: "Limited Edition", href: "#collections" }, { label: "Women Collection", href: "#collections" }] },
  { title: "Company", links: [{ label: "Our story", href: "#story" }, { label: "Craftsmanship", href: "#craftsmanship" }, { label: "Careers", href: "/coming-soon" }, { label: "Press & media", href: "/coming-soon" }] },
  { title: "Legal", links: [{ label: "Privacy policy", href: "/coming-soon" }, { label: "Terms & conditions", href: "/coming-soon" }, { label: "Cookie policy", href: "/coming-soon" }] },
];
const shell = "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";
const wordmark = "w-fit font-[family-name:var(--font-cormorant)] text-[22px] font-semibold leading-none tracking-[0.015em] min-[761px]:text-2xl";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.09] py-10 min-[761px]:py-[52px_84px]" id="contact">
      <div className={`${shell} relative z-[1] grid grid-cols-2 gap-x-5 gap-y-[30px] pb-9 min-[521px]:grid-cols-3 min-[761px]:grid-cols-[1.4fr_repeat(3,0.55fr)] min-[761px]:gap-[42px] min-[761px]:pb-[52px]`}>
        <div className="col-span-2 min-[521px]:col-span-full min-[761px]:col-span-1">
          <Link className={`${wordmark} inline-block text-[42px]`} href="/">SOLENZÉ</Link>
          <div className="mt-[22px] flex gap-[17px]" aria-label="Social media">
            <Link className="grid h-[25px] w-[25px] place-items-center text-[#e4dfd7] transition-colors hover:text-[#b59a68]" href="mailto:hello@solenze.example" aria-label="Email Solenzé"><AtSign size={16} /></Link>
            <Link className="grid h-[25px] w-[25px] place-items-center text-[#e4dfd7] transition-colors hover:text-[#b59a68]" href="/coming-soon" aria-label="Instagram"><Camera size={16} /></Link>
            <Link className="grid h-[25px] w-[25px] place-items-center text-[#e4dfd7] transition-colors hover:text-[#b59a68]" href="/coming-soon" aria-label="Video"><Play size={16} /></Link>
          </div>
        </div>
        {columns.map((column) => <div key={column.title}>
          <h3 className="mb-[18px] mt-[5px] text-sm font-medium text-[#f4f0e9]">{column.title}</h3>
          <ul className="m-0 grid list-none gap-3 p-0">
            {column.links.map((link) => <li key={link.label}><Link className="text-xs text-[#aaa59f] transition-colors hover:text-[#f5f1eb] min-[761px]:text-[13px]" href={link.href}>{link.label}</Link></li>)}
          </ul>
        </div>)}
      </div>
      <div className={`${shell} relative z-[1] flex flex-col gap-2.5 border-t border-white/10 pt-[17px] text-xs text-[#aaa59f] min-[521px]:flex-row min-[521px]:justify-between min-[521px]:gap-5`}>
        <span>© 2026 Solenzé. All rights reserved.</span>
        <Link className="transition-colors hover:text-[#f5f1eb]" href="mailto:hello@solenze.example">Contact atelier</Link>
      </div>
      <div className="pointer-events-none absolute -bottom-[0.3em] -left-3 -right-5 whitespace-nowrap font-[family-name:var(--font-cormorant)] text-[26vw] leading-[0.8] text-white/[0.035]">SOLENZÉ</div>
    </footer>
  );
}
