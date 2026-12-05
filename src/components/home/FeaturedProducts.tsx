import ProductCard from "./components/ProductCard";
import SectionHeading from "./components/SectionHeading";
import CTAButton from "./components/CTAButton";
import { products } from "./data/homeData";

const shell =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[1440px] min-[761px]:w-[calc(100%-5rem)] min-[1101px]:w-[calc(100%-8rem)]";
export default function FeaturedProducts() {
  return (
    <section
      className={`${shell} pt-10 pb-14 min-[521px]:pt-[52px] min-[521px]:pb-[82px]`}
      id="timepieces"
      aria-labelledby="timepieces-title"
    >
      <SectionHeading
        id="timepieces-title"
        title={
          <>
            Our Most Desired
            <br />
            Timepieces
          </>
        }
        description="Crafted with precision and admired worldwide, these signature pieces define timeless elegance."
        action={
          <CTAButton className="group" href="/coming-soon">
            Explore more
          </CTAButton>
        }
      />
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 min-[761px]:grid-cols-4 min-[761px]:gap-[14px]">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
