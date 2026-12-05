import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import CTAButton from "./components/CTAButton";
import RatingDisplay from "./components/RatingDisplay";

const shell = "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";
const serif = "font-[family-name:var(--font-cormorant)] font-normal";

export default function HeroSection() {
  return (
    <section className={`${shell} grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-center gap-x-[9px] gap-y-0 py-[28px_42px] min-[521px]:gap-x-[18px] min-[761px]:grid-cols-[minmax(175px,0.8fr)_minmax(275px,1.2fr)_minmax(150px,0.7fr)] min-[761px]:gap-[18px] min-[761px]:py-[34px_46px] min-[1101px]:grid-cols-[minmax(210px,0.82fr)_minmax(330px,1.35fr)_minmax(190px,0.78fr)] min-[1101px]:gap-7 min-[1101px]:py-[34px_46px]`} id="home" aria-labelledby="hero-title">
      <div className="z-[2] row-start-1 min-[761px]:py-9">
        <h1 className={`${serif} text-[31px] leading-[0.98] min-[521px]:text-[39px] min-[761px]:text-[45px] min-[1101px]:text-[52px] min-[1101px]:leading-[0.92]`} id="hero-title">
          <span className="block">Timeless</span><span className="block">Elegance,</span><span className="block text-[#aaa59f]">Redefined.</span>
        </h1>
        <p className="my-4 max-w-[180px] text-[10px] leading-[1.5] text-[#c1bdb7] min-[521px]:my-[25px_24px] min-[521px]:max-w-[290px] min-[521px]:text-[13px] min-[521px]:leading-[1.65] min-[761px]:text-[11px] min-[761px]:leading-[1.65] min-[1101px]:text-[13px]">
          Discover handcrafted luxury watches that blend tradition with innovation.
        </p>
        <CTAButton className="group max-[520px]:min-h-[38px] max-[520px]:gap-2 max-[520px]:px-3 max-[520px]:text-[10px]" href="#timepieces">Buy now</CTAButton>
      </div>
      <div className="relative col-start-2 row-start-1 min-h-[325px] overflow-hidden bg-[#141313] min-[521px]:min-h-[390px] min-[761px]:col-start-auto min-[761px]:row-start-auto min-[761px]:min-h-[500px] min-[1101px]:min-h-[555px]">
        <Image className="scale-[1.22] object-cover object-[center_58%]" src="/watches/hero-watch.jpg" alt="Cream-dial mechanical watch with a hand-stitched leather strap" fill priority sizes="(max-width: 760px) 52vw, 44vw" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-[#050505] to-transparent" />
      </div>
      <aside className="col-span-2 row-start-2 grid grid-cols-[minmax(0,1fr)_120px] items-center gap-3 pt-[22px] min-[521px]:grid-cols-[minmax(0,1.05fr)_minmax(120px,0.95fr)] min-[521px]:gap-[18px] min-[761px]:col-span-1 min-[761px]:row-start-auto min-[761px]:flex min-[761px]:flex-col min-[761px]:gap-[33px] min-[761px]:pt-14" aria-label="Customer story and reviews">
        <Link className="group relative block aspect-[1.45] overflow-hidden bg-[#171615] min-[761px]:aspect-[1.2]" href="#story" aria-label="Discover the Solenzé story">
          <Image className="object-cover transition-transform duration-700 group-hover:scale-[1.045]" src="/watches/preview-watch.jpg" alt="Black-dial Solenzé timepiece in dramatic light" fill sizes="(max-width: 760px) 48vw, 24vw" />
          <span className="absolute left-1/2 top-1/2 grid h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 place-items-center border border-white/85 bg-white/90 text-[#171615] transition-colors group-hover:bg-[#b59a68] group-hover:text-[#090807] min-[521px]:h-12 min-[521px]:w-12" aria-hidden="true"><Play size={16} fill="currentColor" strokeWidth={1.3} /></span>
        </Link>
        <RatingDisplay />
      </aside>
    </section>
  );
}
