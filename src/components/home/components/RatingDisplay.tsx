import Image from "next/image";
import { Star } from "lucide-react";

const reviewers = [
  { src: "/avatars/reviewer-1.jpg", alt: "Solenzé customer" },
  { src: "/avatars/reviewer-2.jpg", alt: "Solenzé customer" },
  { src: "/avatars/reviewer-3.jpg", alt: "Solenzé customer" },
];

export default function RatingDisplay() {
  return (
    <div className="watch-review" aria-label="Rated 4.5 out of 5 by customers">
      <div className="watch-review__faces" aria-hidden="true">
        {reviewers.map((reviewer) => (
          <Image key={reviewer.src} src={reviewer.src} alt={reviewer.alt} width={48} height={48} />
        ))}
      </div>
      <div className="watch-review__score">
        <Star size={16} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
        <span>4.5</span>
      </div>
      <p>Product Review</p>
    </div>
  );
}