interface SealProps {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  decorative?: boolean;
  "aria-label"?: string;
}

const sizeMap = {
  xs: 14,
  sm: 22,
  md: 28,
  lg: 32,
};

export default function Seal({
  size = "md",
  className = "",
  decorative = false,
  "aria-label": ariaLabel = "Sharp Boys Playbook seal",
}: SealProps) {
  const dimension = sizeMap[size];

  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`seal-inline ${className}`}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : ariaLabel}
    >
      <path d="M2 3 L97 1 L99 97 L3 99 Z" fill="#B3301F" />
      <path
        d="M9 9 L91 8 L92 91 L9 92 Z"
        fill="none"
        stroke="#F6EEE2"
        strokeWidth="2.2"
      />
      <text
        x="50"
        y="71"
        textAnchor="middle"
        fontFamily="var(--font-source-serif), Georgia, serif"
        fontWeight="600"
        fontSize="70"
        fill="#F6EEE2"
      >
        s.
      </text>
    </svg>
  );
}
