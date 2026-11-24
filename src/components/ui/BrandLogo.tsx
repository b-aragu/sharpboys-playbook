"use client";

import { forwardRef } from "react";

interface BrandLogoProps extends React.SVGAttributes<SVGSVGElement> {
  variant?: "full" | "compact" | "icon" | "avatar";
  className?: string;
}

const BrandLogo = forwardRef<SVGSVGElement, BrandLogoProps>(
  (
    {
      variant = "full",
      className = "",
      width,
      height,
      "aria-label": ariaLabel = "SharpBoys Playbook",
      ...props
    },
    ref
  ) => {
    const sizeMap = {
      full: { width: width ?? 160, height: height ?? 40 },
      compact: { width: width ?? 120, height: height ?? 30 },
      icon: { width: width ?? 40, height: height ?? 40 },
      avatar: { width: width ?? 80, height: height ?? 80 },
    };

    const { width: w, height: h } = sizeMap[variant];

    return (
      <svg
        ref={ref}
        width={w}
        height={h}
        viewBox="0 0 400 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={ariaLabel}
        role="img"
        className={className}
        {...props}
      >
        <defs>
          <linearGradient id="inkBlueGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#16248F" />
            <stop offset="100%" stopColor="#2A3BC8" />
          </linearGradient>
          <linearGradient id="yellowGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFD63A" />
            <stop offset="100%" stopColor="#FFE066" />
          </linearGradient>
        </defs>

        {/* Mascot/Character - Simplified vector representation */}
        {variant === "full" || variant === "compact" || variant === "avatar" ? (
          <g transform="translate(10, 10)">
            {/* Fedora Hat */}
            <path
              d="M25 0 C25 -8 35 -8 35 0 C35 5 25 5 25 0 Z"
              fill="#0E1330"
            />
            <path
              d="M15 0 C15 -4 45 -4 45 0 C45 3 15 3 15 0 Z"
              fill="#16248F"
            />
            <ellipse cx="30" cy="0" rx="15" ry="3" fill="#0E1330" />

            {/* Face */}
            <ellipse cx="30" cy="20" rx="18" ry="22" fill="#D4A574" />

            {/* Sunglasses */}
            <g fill="none" stroke="#0E1330" strokeWidth="2.5">
              <rect x="14" y="12" width="16" height="12" rx="3" fill="#0E1330" opacity="0.9" />
              <rect x="30" y="12" width="16" height="12" rx="3" fill="#0E1330" opacity="0.9" />
              <line x1="29" y1="18" x2="31" y2="18" stroke="#0E1330" strokeWidth="2" />
            </g>

            {/* Smile */}
            <path
              d="M22 32 Q30 38 38 32"
              stroke="#0E1330"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />

            {/* Collar/Jacket */}
            <path
              d="M12 45 L30 55 L48 45"
              stroke="#16248F"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M12 45 L30 58 L48 45"
              stroke="#FFD63A"
              strokeWidth="1.5"
              fill="none"
            />
          </g>
        ) : null}

        {/* Wordmark - SharpBoys */}
        <g transform="translate({variant === 'full' ? 80 : variant === 'compact' ? 50 : 0}, 10)">
          <text
            x="0"
            y="30"
            fontFamily="Archivo Black, sans-serif"
            fontSize={variant === "full" ? 32 : variant === "compact" ? 24 : 0}
            fontWeight="400"
            fill="url(#inkBlueGradient)"
            letterSpacing="-0.5px"
          >
            SharpBoys
          </text>

          {/* Playbook ribbon */}
          {variant === "full" && (
            <g transform="translate(0, 38)">
              <path
                d="M0 0 L100 0 L110 8 L100 16 L0 16 L-10 8 Z"
                fill="url(#yellowGradient)"
              />
              <text
                x="50"
                y="12"
                fontFamily="Archivo Black, sans-serif"
                fontSize="10"
                fontWeight="400"
                fill="#0E1330"
                textAnchor="middle"
                letterSpacing="1px"
              >
                PLAYBOOK
              </text>
            </g>
          )}

          {variant === "compact" && (
            <text
              x="0"
              y="50"
              fontFamily="Archivo Black, sans-serif"
              fontSize="10"
              fontWeight="400"
              fill="#FFD63A"
              letterSpacing="1.5px"
            >
              PLAYBOOK
            </text>
          )}
        </g>

        {/* Tagline for full variant */}
        {variant === "full" && (
          <text
            x="80"
            y="75"
            fontFamily="DM Sans, sans-serif"
            fontSize="11"
            fontWeight="500"
            fill="#5B6085"
            letterSpacing="0.5px"
          >
            THINK SHARP. MOVE SMART.
          </text>
        )}
      </svg>
    );
  }
);

BrandLogo.displayName = "BrandLogo";

export default BrandLogo;