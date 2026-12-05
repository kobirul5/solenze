import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "../data/homeData";

interface ProductCardProps {
  product: Product;
}
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="min-w-0">
      <Link
        className="group relative block aspect-[0.82] overflow-hidden bg-[#141313]"
        href={`/coming-soon?piece=${product.id}`}
        aria-label={`View ${product.name}, ${product.price}`}
      >
        <Image
          className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 520px) 44vw, (max-width: 760px) 44vw, 24vw"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[34%] bg-gradient-to-t from-black/75 to-transparent" />
        <span
          className="absolute bottom-3 right-3 z-[1] grid h-8 w-10 place-items-center border border-white/20 bg-[#12100f]/85 transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#b59a68] group-hover:bg-[#b59a68] group-hover:text-[#100e0b] min-[761px]:h-9 min-[761px]:w-12"
          aria-hidden="true"
        >
          <ArrowRight size={17} strokeWidth={1.5} />
        </span>
      </Link>
      <div className="flex flex-col items-start justify-between gap-2 pt-3.5 min-[521px]:flex-row">
        <div>
          <span className="block text-sm leading-[1.4] min-[761px]:text-[15px]">
            {product.name}
          </span>
          <span className="mt-1 block text-xs text-[#a7a29c] min-[761px]:text-[13px]">
            {product.collection}
          </span>
        </div>
        <span className="whitespace-nowrap text-sm text-[#e8e2d9] min-[761px]:text-[15px]">
          {product.price}
        </span>
      </div>
    </article>
  );
}
