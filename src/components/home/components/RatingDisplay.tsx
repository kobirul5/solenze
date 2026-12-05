import Image from "next/image";
import { Star } from "lucide-react";

const reviewers = [
  { src: "/avatars/reviewer-1.jpg", alt: "Solenzé customer" },
  { src: "/avatars/reviewer-2.jpg", alt: "Solenzé customer" },
  { src: "/avatars/reviewer-3.jpg", alt: "Solenzé customer" },
];

export default function RatingDisplay() {
  return (
    <div className="grid gap-2 text-[#f5f1eb] min-[761px]:gap-[14px]" aria-label="Rated 4.5 out of 5 by customers">
      <div className="flex pl-0.5" aria-hidden="true">
        {reviewers.map((reviewer) => <Image className="-ml-[5px] h-[31px] w-[31px] rounded-full border-2 border-[#050505] object-cover first:ml-0 min-[521px]:h-[37px] min-[521px]:w-[37px] min-[761px]:h-12 min-[761px]:w-12" key={reviewer.src} src={reviewer.src} alt={reviewer.alt} width={48} height={48} />)}
      </div>
      <div className="flex items-center gap-[7px] text-[13px] font-semibold min-[521px]:text-[15px]"><Star className="text-[#b59a68]" size={16} fill="currentColor" strokeWidth={1.2} aria-hidden="true" /><span>4.5</span></div>
      <p className="-mt-1.5 m-0 text-[10px] text-[#a7a29c] min-[521px]:text-xs">Product Review</p>
    </div>
  );
}
