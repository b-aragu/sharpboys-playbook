import { preload } from "react-dom";
import { getTextureBySlug, getTextureSrcSet } from "@/lib/textures";
import type { EditorialPrint } from "@/lib/types";

interface TexturePrintProps {
  slug?: string;
  print?: EditorialPrint;
  priority?: boolean;
  sizes?: string;
  variant?: "print" | "banner";
  className?: string;
  captionPrefix?: string;
}

export function sanityImageUrl(
  baseUrl: string,
  width: number,
  quality: number
): string {
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}auto=format&w=${width}&q=${quality}&fit=max`;
}

export function getPrintSources(print?: EditorialPrint, fallbackSlug?: string) {
  const local = fallbackSlug ? getTextureBySlug(fallbackSlug) : undefined;
  const cdnUrl = print?.imageUrl;

  if (cdnUrl) {
    return {
      title: print.title || local?.title || "Kenyan print",
      alt: print.alt || local?.alt || print.title || "Kenyan editorial print",
      objectPosition: print.objectPosition || local?.objectPosition || "50% 50%",
      averageColor: print.averageColor || local?.averageColor || "#EDE2D0",
      lqip: print.lqip,
      width: print.width || local?.previewSize[0] || 675,
      height: print.height || local?.previewSize[1] || 1200,
      avifSrcSet: null as string | null,
      webpSrcSet: [
        `${sanityImageUrl(cdnUrl, 360, 56)} 360w`,
        `${sanityImageUrl(cdnUrl, 540, 52)} 540w`,
        `${sanityImageUrl(cdnUrl, 720, 56)} 720w`,
      ].join(", "),
      fallbackSrc: sanityImageUrl(cdnUrl, 540, 52),
      thumbAvifSrcSet: null as string | null,
      thumbWebpSrcSet: [
        `${sanityImageUrl(cdnUrl, 144, 60)} 144w`,
        `${sanityImageUrl(cdnUrl, 360, 56)} 360w`,
      ].join(", "),
      thumbFallbackSrc: sanityImageUrl(cdnUrl, 144, 60),
      preloadHref: sanityImageUrl(cdnUrl, 360, 56),
      preloadType: "image/webp" as const,
    };
  }

  if (!local) return null;

  return {
    title: local.title,
    alt: local.alt,
    objectPosition: local.objectPosition,
    averageColor: local.averageColor,
    lqip: undefined,
    width: local.previewSize[0],
    height: local.previewSize[1],
    avifSrcSet: getTextureSrcSet(local.slug, "avif"),
    webpSrcSet: getTextureSrcSet(local.slug, "webp"),
    fallbackSrc: `/textures/${local.slug}-540.webp`,
    thumbAvifSrcSet: `/textures/${local.slug}-144.avif 144w, /textures/${local.slug}-360.avif 360w`,
    thumbWebpSrcSet: `/textures/${local.slug}-144.webp 144w, /textures/${local.slug}-360.webp 360w`,
    thumbFallbackSrc: `/textures/${local.slug}-144.webp`,
    preloadHref: `/textures/${local.slug}-360.avif`,
    preloadType: "image/avif" as const,
  };
}

export default function TexturePrint({
  slug,
  print,
  priority = false,
  sizes = "(max-width: 899px) 100vw, 38vw",
  variant = "print",
  className = "",
  captionPrefix,
}: TexturePrintProps) {
  const resolved = getPrintSources(print, slug || print?.slug);
  if (!resolved) return null;

  if (priority) {
    preload(resolved.preloadHref, {
      as: "image",
      type: resolved.preloadType,
      imageSrcSet: resolved.avifSrcSet || resolved.webpSrcSet,
      imageSizes: sizes,
      fetchPriority: "high",
    });
  }

  const frameClass =
    variant === "banner"
      ? "texture-frame texture-frame-banner"
      : "texture-frame";

  return (
    <figure className={`texture-figure ${className}`}>
      <div
        className={frameClass}
        style={{
          backgroundColor: resolved.averageColor,
          backgroundImage: resolved.lqip ? `url(${resolved.lqip})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: resolved.objectPosition,
        }}
      >
        <picture>
          {resolved.avifSrcSet && (
            <source
              type="image/avif"
              srcSet={resolved.avifSrcSet}
              sizes={sizes}
            />
          )}
          <source type="image/webp" srcSet={resolved.webpSrcSet} sizes={sizes} />
          <img
            src={resolved.fallbackSrc}
            alt={resolved.alt}
            width={resolved.width}
            height={resolved.height}
            style={{ objectPosition: resolved.objectPosition }}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding={priority ? "sync" : "async"}
          />
        </picture>
      </div>
      <figcaption className="texture-caption">
        <span className="font-medium text-ink">
          {captionPrefix ? `${captionPrefix} — ${resolved.title}` : resolved.title}
        </span>
      </figcaption>
    </figure>
  );
}
