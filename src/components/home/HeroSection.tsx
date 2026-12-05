import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import CTAButton from "./components/CTAButton";
import RatingDisplay from "./components/RatingDisplay";

const shell = "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[521px]:w-[calc(100%-4rem)] min-[1101px]:w-[calc(100%-8rem)]";
const serif = "font-[family-name:var(--font-cormorant)] font-normal";

export default function HeroSection() {
  return (
    <section
      className={`${shell} grid grid-cols-1 items-center gap-8 py-10 min-[640px]:h-[360px] min-[640px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,0.76fr)] min-[640px]:gap-5 min-[640px]:py-0 min-[1101px]:gap-7`}
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="z-[2] min-[640px]:py-9">
        <h1
          className={`${serif} [font-variant:small-caps] text-[36px] leading-[0.9] tracking-[-0.025em] min-[640px]:text-[32px] min-[1101px]:text-[52px]`}
          id="hero-title"
        >
          <span className="block">Timeless</span>
          <span className="block">Elegance,</span>
          <span className="block text-[#aaa59f]">Redefined.</span>
        </h1>
        <p className="my-5 max-w-[290px] text-[13px] leading-[1.4] text-[#c1bdb7] min-[640px]:my-[22px_17px] min-[640px]:max-w-[175px] min-[640px]:text-[11px] min-[1101px]:text-[13px]">
          Discover handcrafted luxury watches that blend tradition with innovation.
        </p>
        <CTAButton
          className="min-h-[38px] gap-2 px-4 text-[11px] min-[640px]:min-h-[30px] min-[640px]:px-5"
          href="#timepieces"
        >
          Buy now
        </CTAButton>
      </div>

      <div className="relative mx-auto h-[390px] w-full max-w-[360px] overflow-hidden min-[640px]:h-[340px] min-[640px]:max-w-none">
        <Image
          className="scale-[1.6] object-cover object-[center_62%] min-[640px]:-translate-y-[119px] min-[640px]:scale-[1.55]"
          src="/watches/hero-watch.jpg"
          alt="Cream-dial mechanical watch with a hand-stitched leather strap"
          fill
          priority
          sizes="(max-width: 639px) 90vw, 36vw"
        />
        <div
          className="absolute inset-x-0 bottom-2 flex items-center justify-center gap-2"
          role="group"
          aria-label="Featured watch slides"
        >
          <span className="grid h-[27px] w-[27px] place-items-center rounded-full bg-[#292726]" aria-label="Slide 1 of 3">
            <span className="h-2 w-2 rounded-full bg-[#e05232]" />
          </span>
          <span className="grid h-[27px] w-[27px] place-items-center rounded-full bg-[#292726]" aria-label="Slide 2 of 3">
            <span className="h-2 w-2 rounded-full bg-[#77712e]" />
          </span>
          <span className="grid h-[27px] w-[27px] place-items-center rounded-full bg-[#292726]" aria-label="Slide 3 of 3">
            <span className="h-2 w-2 rounded-full bg-[#752d31]" />
          </span>
        </div>
      </div>

      <aside
        className="mx-auto grid w-full max-w-[300px] grid-cols-[minmax(0,1fr)_120px] items-center gap-5 min-[640px]:mx-0 min-[640px]:grid-cols-1 min-[640px]:gap-[72px] min-[640px]:pt-[23px]"
        aria-label="Customer story and reviews"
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
            className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/85 bg-white/95 text-[#171615] transition-colors group-hover:bg-[#b59a68]"
            aria-hidden="true"
          >
            <Play size={16} fill="currentColor" strokeWidth={1.3} />
          </span>
        </Link>
        <RatingDisplay />
      </aside>
    </section>
  );
}
