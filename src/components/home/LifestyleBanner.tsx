import Image from "next/image";
import Link from "next/link";

const serif = "font-[family-name:var(--font-cormorant)] font-normal";
export default function LifestyleBanner() {
  return (
    <section
      className="relative isolate flex min-h-[390px] items-end bg-[#111] py-[34px] min-[521px]:min-h-[520px] min-[521px]:py-[58px]"
      id="story"
      aria-labelledby="story-title"
    >
      <Image
        className="-z-20 object-cover object-[center_44%]"
        src="/watches/lifestyle.png"
        alt="A gentleman in a tailored suit wearing a classic wristwatch"
        fill
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,0,0,0.78),rgba(0,0,0,0.12)_65%),linear-gradient(90deg,rgba(0,0,0,0.2),transparent_70%)]" />
      <div className="mx-auto flex w-[calc(100%-2.5rem)] flex-col items-start justify-between gap-5 min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)] min-[1440px]:max-w-[1440px] min-[761px]:flex-row min-[761px]:items-end min-[761px]:gap-9">
        <h2
          className={`${serif} [font-variant:small-caps] m-0 max-w-[460px] text-[36px] leading-[0.94] tracking-[0.01em] min-[521px]:text-[44px] min-[761px]:text-[52px] min-[1101px]:text-[58px]`}
          id="story-title"
        >
          Where Time
          <br />
          Becomes Style
        </h2>
        <p className="m-0 max-w-[600px] text-[24px] leading-[1.45] text-[#e0dcd6] min-[761px]:max-w-[640px]">
          From power meetings to midnight soirées, discover pieces crafted to
          accompany your finest hours.{" "}
          <Link
            className="text-[#f5f1eb] underline decoration-[#b59a68] underline-offset-4"
            href="#craftsmanship"
          >
            Our story <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
