import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import CTAButton from "./components/CTAButton";
import RatingDisplay from "./components/RatingDisplay";

export default function HeroSection() {
  return (
    <section className="watch-shell watch-hero" id="home" aria-labelledby="hero-title">
      <div className="watch-hero__copy">
        <h1 className="watch-serif" id="hero-title">
          <span>Timeless</span>
          <span>Elegance,</span>
          <span>Redefined.</span>
        </h1>
        <p>Discover handcrafted luxury watches that blend tradition with innovation.</p>
        <CTAButton href="#timepieces">Buy now</CTAButton>
      </div>

      <div className="watch-hero__visual">
        <Image
          className="watch-hero__image"
          src="/watches/hero-watch.jpg"
          alt="Cream-dial mechanical watch with a hand-stitched leather strap"
          fill
          priority
          sizes="(max-width: 760px) 52vw, 44vw"
        />
      </div>

      <aside className="watch-hero__aside" aria-label="Customer story and reviews">
        <Link className="watch-preview" href="#story" aria-label="Discover the Solenzé story">
          <Image
            src="/watches/preview-watch.jpg"
            alt="Black-dial Solenzé timepiece in dramatic light"
            fill
            sizes="(max-width: 760px) 48vw, 24vw"
          />
          <span className="watch-play" aria-hidden="true">
            <Play size={16} fill="currentColor" strokeWidth={1.3} />
          </span>
        </Link>
        <RatingDisplay />
      </aside>
    </section>
  );
}