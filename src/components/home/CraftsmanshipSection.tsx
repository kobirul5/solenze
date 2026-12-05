import Image from "next/image";
import CTAButton from "./components/CTAButton";

const shell = "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";

export default function CraftsmanshipSection() {
  return (
    <section
      className={`${shell} grid grid-cols-1 items-stretch gap-8 py-[48px_56px] min-[521px]:grid-cols-2 min-[521px]:gap-8 min-[521px]:py-[64px_76px] min-[761px]:gap-14 min-[1101px]:gap-[88px] min-[1101px]:py-[96px_112px]`}
      id="craftsmanship"
      aria-labelledby="craftsmanship-title"
    >
      <div className="group relative min-h-[360px] overflow-hidden bg-[#151413] min-[521px]:min-h-[420px] min-[761px]:min-h-[500px] min-[1101px]:min-h-[560px]">
        <Image
          className="object-cover object-[50%_42%] transition-transform duration-700 group-hover:scale-[1.045]"
          src="/watches/craftsmanship.jpg"
          alt="Close-up of a gold mechanical watch with an intricate dial"
          fill
          sizes="(max-width: 520px) 100vw, 48vw"
        />
      </div>

      <div className="flex flex-col justify-between gap-8">
        <div>
          <h2
            className="mb-4 mt-0 font-[family-name:var(--font-cormorant)] [font-variant:small-caps] text-[36px] font-normal leading-[0.94] tracking-[0.01em] text-[#f5f1eb] min-[521px]:text-[44px] min-[761px]:mb-5 min-[761px]:text-[52px] min-[1101px]:text-[60px]"
            id="craftsmanship-title"
          >
            Craftsmanship<br />Beyond Time
          </h2>
          <p className="m-0 max-w-[440px] text-sm leading-[1.65] text-[#c3beb7] min-[761px]:text-[15px] min-[1101px]:text-base">
            Every timepiece is meticulously designed with Swiss precision and modern artistry. Our watches are more than accessories—they are legacies.
          </p>
        </div>

        <div className="flex flex-col gap-5 min-[761px]:flex-row min-[761px]:items-end min-[761px]:justify-between min-[761px]:gap-6">
          <div className="group relative aspect-[5/4] w-full max-w-[270px] overflow-hidden bg-[#161514] min-[521px]:max-w-[250px] min-[1101px]:max-w-[280px]">
            <Image
              className="object-cover object-[center_48%] transition-transform duration-700 group-hover:scale-[1.045]"
              src="/watches/detail-watch.jpg"
              alt="Three polished mechanical watches with detailed dials"
              fill
              sizes="(max-width: 520px) 75vw, 280px"
            />
          </div>
          <CTAButton className="shrink-0" href="/coming-soon">Learn more</CTAButton>
        </div>
      </div>
    </section>
  );
}
