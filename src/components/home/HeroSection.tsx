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
      className={`${shell} grid grid-cols-1 items-center gap-8 py-10 min-[640px]:h-[600px] min-[640px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1.3fr)_minmax(0,0.65fr)] min-[640px]:gap-5 min-[640px]:py-0 min-[1101px]:h-[740px] min-[1101px]:gap-7`}
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="z-[2] min-[640px]:py-9">
        <h1
          className={`${serif} [font-variant:small-caps] text-[56px] leading-[0.9] tracking-[-0.025em] min-[640px]:text-[52px] min-[1101px]:text-[80px]`}
          id="hero-title"
        >
          <span className="block">Timeless</span>
          <span className="block">Elegance,</span>
          <span className="block text-[#aaa59f]">Redefined.</span>
        </h1>
        <p className="my-5 max-w-[290px] text-[15px] leading-[1.4] text-[#c1bdb7] min-[640px]:my-[22px_17px] min-[640px]:max-w-[190px] min-[640px]:text-[13px] min-[1101px]:text-[15px]">
          Discover handcrafted luxury watches that blend tradition with innovation.
        </p>
        <CTAButton
          className="min-h-[38px] gap-2 px-4 text-[11px] min-[640px]:min-h-[30px] min-[640px]:px-5"
          href="#timepieces"
        >
          Buy now
        </CTAButton>
      </div>

      <div className="relative mx-auto h-[600px] w-full max-w-[480px] overflow-hidden min-[640px]:h-[580px] min-[640px]:max-w-none min-[1101px]:h-[700px]">
        <Image
          className="object-contain object-center"
          src="/hero/watch.png"
          alt="Gold-dial mechanical watch with a brown leather strap"
          fill
          priority
          sizes="(max-width: 639px) 90vw, 36vw"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#000000_0%,transparent_18%,transparent_82%,#000000_100%)]"
          aria-hidden="true"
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
