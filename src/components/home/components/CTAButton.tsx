import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function CTAButton({
  href,
  children,
  className = "",
}: CTAButtonProps) {
  return (
    <Link
      className={`group inline-flex min-h-[46px] w-fit items-center justify-center gap-4 border border-[#f5f1eb]/25 bg-[#1a1716] px-6 text-[13px] text-[#f5f1eb] transition-colors duration-200 hover:border-[#b59a68] hover:bg-[#b59a68] hover:text-[#100e0b] min-[761px]:min-h-[52px] min-[761px]:px-8 min-[761px]:text-[15px] ${className}`}
      href={href}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
        size={18}
        strokeWidth={1.5}
      />
    </Link>
  );
}
