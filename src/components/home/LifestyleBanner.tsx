import Image from "next/image";
import Link from "next/link";

export default function LifestyleBanner() {
  return (
    <section className="watch-banner" id="story" aria-labelledby="story-title">
      <Image
        className="watch-banner__image"
        src="/watches/lifestyle.jpg"
        alt="A gentleman in a tailored suit wearing a classic wristwatch"
        fill
        sizes="100vw"
      />
      <div className="watch-shell watch-banner__content">
        <h2 className="watch-serif" id="story-title">Where Time<br />Becomes Style</h2>
        <p>From power meetings to midnight soirées, discover pieces crafted to accompany your finest hours. <Link href="#craftsmanship">Our story <span aria-hidden="true">→</span></Link></p>
      </div>
    </section>
  );
}