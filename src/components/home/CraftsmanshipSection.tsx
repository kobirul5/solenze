import Image from "next/image";
import SectionHeading from "./components/SectionHeading";
import CTAButton from "./components/CTAButton";

export default function CraftsmanshipSection() {
  return (
    <section className="watch-shell watch-craftsmanship" id="craftsmanship" aria-labelledby="craftsmanship-title">
      <div className="craftsmanship__image">
        <Image
          src="/watches/craftsmanship.jpg"
          alt="A watchmaker's hands assembling a mechanical timepiece"
          fill
          sizes="(max-width: 520px) 100vw, 54vw"
        />
      </div>
      <div className="watch-craftsmanship__copy">
        <SectionHeading id="craftsmanship-title" title={<>Craftsmanship<br />Beyond Time</>} />
        <p>Every timepiece is meticulously designed with Swiss precision and modern artistry. Our watches are more than accessories — they are legacies, made to be passed on.</p>
        <div className="craftsmanship__detail">
          <Image
            src="/watches/detail-watch.jpg"
            alt="Close detail of a blue watch dial and polished case"
            fill
            sizes="(max-width: 520px) 75vw, 22vw"
          />
        </div>
        <CTAButton href="/coming-soon">Learn more</CTAButton>
      </div>
    </section>
  );
}