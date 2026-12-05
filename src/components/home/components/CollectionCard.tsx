import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Collection } from "../data/homeData";

interface CollectionCardProps {
  collection: Collection;
  index: number;
}

const slotClasses: Record<number, string> = {
  0: "aspect-[3/4] min-[521px]:aspect-auto min-[521px]:col-start-1 min-[521px]:row-start-1 min-[521px]:row-span-2 min-[521px]:h-full",
  1: "aspect-[3/4] min-[521px]:aspect-[387/296] min-[521px]:col-start-2 min-[521px]:row-start-1",
  2: "aspect-[3/4] min-[521px]:aspect-[387/296] min-[521px]:col-start-2 min-[521px]:row-start-2",
  3: "aspect-[3/4] min-[521px]:aspect-auto min-[521px]:col-start-3 min-[521px]:row-start-1 min-[521px]:row-span-2 min-[521px]:h-full",
};

export default function CollectionCard({
  collection,
  index,
}: CollectionCardProps) {
  return (
    <Link
      className={`group relative block overflow-hidden bg-[#121110] ${slotClasses[index] ?? ""}`}
      href={`/coming-soon?collection=${collection.id}`}
      aria-label={`Explore ${collection.name}`}
    >
      <Image
        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.045]"
        src={collection.image}
        alt={collection.alt}
        fill
        sizes="(max-width: 520px) 46vw, 33vw"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[45%] bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <span className="absolute inset-x-3 bottom-3 z-[1] flex items-center justify-between gap-2 text-xs font-normal tracking-[0.01em] text-[#f5f1eb] min-[521px]:inset-x-4 min-[521px]:bottom-3.5 min-[521px]:text-sm min-[761px]:inset-x-5 min-[761px]:bottom-4 min-[761px]:text-base">
        <span>{collection.name}</span>
        <span
          className="grid h-8 w-10 shrink-0 place-items-center border border-white/20 bg-[#141210]/85 text-[#f5f1eb] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#b59a68] group-hover:bg-[#b59a68] group-hover:text-[#100e0b] min-[761px]:h-10 min-[761px]:w-[58px]"
          aria-hidden="true"
        >
          <ArrowRight size={18} strokeWidth={1.4} />
        </span>
      </span>
    </Link>
  );
}
