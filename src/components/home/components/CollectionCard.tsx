import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Collection } from "../data/homeData";

interface CollectionCardProps { collection: Collection; tall: boolean }
export default function CollectionCard({ collection, tall }: CollectionCardProps) {
  return (
    <Link className={`group relative block min-h-[210px] overflow-hidden bg-[#171615] ${tall ? "min-h-[260px] min-[521px]:row-span-2 min-[521px]:min-h-[388px] min-[761px]:min-h-[470px]" : "min-[521px]:min-h-[190px]"} ${tall && collection.id === "women" ? "min-[521px]:col-start-3" : ""}`} href={`/coming-soon?collection=${collection.id}`} aria-label={`Explore ${collection.name}`}>
      <Image className="object-cover transition-transform duration-700 group-hover:scale-[1.045]" src={collection.image} alt={collection.alt} fill sizes="(max-width: 520px) 46vw, (max-width: 760px) 30vw, 32vw" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[34%] bg-gradient-to-t from-black/75 to-transparent" />
      <span className="absolute inset-x-2 bottom-2 z-[1] flex items-center justify-between gap-2 text-[10px] min-[521px]:inset-x-3 min-[521px]:bottom-3 min-[521px]:text-xs">
        <span>{collection.name}</span>
        <span className="grid h-[25px] w-8 shrink-0 place-items-center border border-white/20 bg-[#12100f]/80 transition-transform duration-200 group-hover:translate-x-1 min-[521px]:h-7 min-[521px]:w-[38px]" aria-hidden="true"><ArrowRight size={15} strokeWidth={1.5} /></span>
      </span>
    </Link>
  );
}
