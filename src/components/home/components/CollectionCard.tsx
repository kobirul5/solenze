import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Collection } from "../data/homeData";

interface CollectionCardProps {
  collection: Collection;
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Link
      className={`collection-card collection-card--${collection.layout}`}
      href={`/coming-soon?collection=${collection.id}`}
      aria-label={`Explore ${collection.name}`}
    >
      <Image
        src={collection.image}
        alt={collection.alt}
        fill
        sizes="(max-width: 520px) 46vw, (max-width: 760px) 30vw, 32vw"
      />
      <span className="collection-card__label">
        <span>{collection.name}</span>
        <span className="collection-card__arrow" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={1.5} />
        </span>
      </span>
    </Link>
  );
}