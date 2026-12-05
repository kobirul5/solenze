import CollectionCard from "./components/CollectionCard";
import SectionHeading from "./components/SectionHeading";
import { collections } from "./data/homeData";

const shell = "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";
export default function SignatureCollections() {
  return (
    <section className={`${shell} py-[38px_52px] min-[521px]:py-[58px_72px]`} id="collections" aria-labelledby="collections-title">
      <SectionHeading id="collections-title" title={<>Our Signature<br />Collections</>} description="Timeless craftsmanship, designed for every style." />
      <div className="grid grid-cols-2 grid-rows-[repeat(2,minmax(190px,1fr))] gap-2 min-[521px]:grid-cols-3 min-[521px]:grid-rows-[repeat(2,minmax(140px,1fr))] min-[761px]:gap-3" aria-labelledby="collections-title">
        {collections.map((collection, index) => <CollectionCard key={collection.id} collection={collection} tall={index === 0 || index === 3} />)}
      </div>
    </section>
  );
}
