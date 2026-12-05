import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "../data/homeData";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link
        className="product-card__image"
        href={`/coming-soon?piece=${product.id}`}
        aria-label={`View ${product.name}, ${product.price}`}
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 520px) 44vw, (max-width: 760px) 44vw, 24vw"
        />
        <span className="product-card__arrow" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={1.5} />
        </span>
      </Link>
      <div className="product-card__meta">
        <div>
          <span className="product-card__name">{product.name}</span>
          <span className="product-card__collection">{product.collection}</span>
        </div>
        <span className="product-card__price">{product.price}</span>
      </div>
    </article>
  );
}