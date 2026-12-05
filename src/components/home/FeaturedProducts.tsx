import ProductCard from "./components/ProductCard";
import SectionHeading from "./components/SectionHeading";
import CTAButton from "./components/CTAButton";
import { products } from "./data/homeData";

export default function FeaturedProducts() {
  return (
    <section className="watch-shell watch-section watch-featured" id="timepieces" aria-labelledby="timepieces-title">
      <SectionHeading
        id="timepieces-title"
        title={<>Our Most Desired<br />Timepieces</>}
        description="Crafted with precision and admired worldwide, these signature pieces define timeless elegance."
        action={<CTAButton href="/coming-soon">Explore more</CTAButton>}
      />
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}