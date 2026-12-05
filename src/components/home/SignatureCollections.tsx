import CollectionCard from "./components/CollectionCard";
import SectionHeading from "./components/SectionHeading";
import { collections } from "./data/homeData";

export default function SignatureCollections() {
  return (
    <section className="watch-shell watch-section" id="collections" aria-labelledby="collections-title">
      <SectionHeading
        id="collections-title"
        title={<>Our Signature<br />Collections</>}
        description="Timeless craftsmanship, designed for every style."
      />
      <div className="collection-grid" aria-labelledby="collections-title">
        {collections.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </div>
    </section>
  );
}