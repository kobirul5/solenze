import Image from "next/image";
import CTAButton from "./components/CTAButton";

const shell = "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";
export default function CraftsmanshipSection() {
  return (
    <section className={`${shell} grid grid-cols-1 items-center gap-[25px] py-[48px_55px] min-[521px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] min-[521px]:gap-6 min-[521px]:py-[58px_68px] min-[761px]:gap-[clamp(40px,8vw,120px)] min-[761px]:py-[94px_110px]`} id="craftsmanship" aria-labelledby="craftsmanship-title">
      <div className="group relative min-h-[380px] overflow-hidden bg-[#151413] min-[521px]:min-h-[400px] min-[761px]:min-h-[510px]">
        <Image className="object-cover object-[50%_42%] transition-transform duration-700 group-hover:scale-[1.045]" src="/watches/craftsmanship.jpg" alt="Close-up of a gold mechanical watch with an intricate dial" fill sizes="(max-width: 520px) 100vw, 54vw" />
      </div>
      <div className="max-w-none py-[22px] min-[521px]:max-w-[500px]">
        <h2 className="mb-5 mt-0 font-[family-name:var(--font-cormorant)] text-[30px] font-normal leading-[0.98] min-[521px]:text-[33px] min-[761px]:mb-5 min-[761px]:text-[43px]" id="craftsmanship-title">Craftsmanship<br />Beyond Time</h2>
        <p className="m-0 max-w-[410px] text-[11px] leading-[1.75] text-[#c3beb7] min-[761px]:text-xs">Every timepiece is meticulously designed with Swiss precision and modern artistry. Our watches are more than accessories — they are legacies, made to be passed on.</p>
        <div className="relative ml-auto my-5 h-40 w-[75%] overflow-hidden bg-[#161514] min-[521px]:my-5 min-[521px]:h-32 min-[521px]:w-[86%] min-[761px]:my-[30px_25px] min-[761px]:h-[188px] min-[761px]:w-[270px]">
          <Image className="object-cover object-[center_48%]" src="/watches/detail-watch.jpg" alt="Three polished mechanical watches with detailed dials" fill sizes="(max-width: 520px) 75vw, 22vw" />
        </div>
        <CTAButton className="group" href="/coming-soon">Learn more</CTAButton>
      </div>
    </section>
  );
}
