import Link from "next/link";
import Seal from "./Seal";

interface BrandLogoProps {
  variant?: "header" | "footer" | "compact";
  className?: string;
  "aria-label"?: string;
}

export default function BrandLogo({
  variant = "header",
  className = "",
}: BrandLogoProps) {
  const sealSize = variant === "footer" ? "sm" : "md";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 font-sans font-medium text-[16px] leading-[1.4] tracking-[0.01em] text-ink min-h-[44px] ${className}`}
    >
      <Seal size={sealSize} decorative />
      <span>Sharp Boys Playbook</span>
    </Link>
  );
}
