import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "../data/homeData";

interface ProductCardProps { product: Product }
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="min-w-0">
      <Link className="group relative block aspect-[0.82] overflow-hidden bg-[#141313]" href={`/coming-soon?piece=${product.id}`} aria-label={`View ${product.name}, ${product.price}`}>
        <Image className="object-cover transition-transform duration-700 group-hover:scale-[1.045]" src={product.image} alt={product.alt} fill sizes="(max-width: 520px) 44vw, (max-width: 760px) 44vw, 24vw" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[34%] bg-gradient-to-t from-black/75 to-transparent" />
        <span className="absolute bottom-2.5 right-2.5 z-[1] grid h-7 w-[38px] place-items-center border border-white/20 bg-[#12100f]/80 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true"><ArrowRight size={15} strokeWidth={1.5} /></span>
      </Link>
      <div className="flex flex-col items-start justify-between gap-2 pt-[11px] min-[521px]:flex-row">
        <div><span className="block text-xs leading-[1.4]">{product.name}</span><span className="mt-1 block text-[10px] text-[#a7a29c]">{product.collection}</span></div>
        <span className="whitespace-nowrap text-xs text-[#e8e2d9]">{product.price}</span>
      </div>
    </article>
  );
}
