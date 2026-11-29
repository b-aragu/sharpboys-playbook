import { preload } from "react-dom";
import { getTextureBySlug, getTextureSrcSet } from "@/lib/textures";

interface TexturePrintProps {
  slug: string;
  priority?: boolean;
  sizes?: string;
  variant?: "print" | "banner";
  className?: string;
  captionPrefix?: string;
}

export default function TexturePrint({
  slug,
  priority = false,
  sizes = "(max-width: 899px) 100vw, 38vw",
  variant = "print",
  className = "",
  captionPrefix,
}: TexturePrintProps) {
  const texture = getTextureBySlug(slug);
  if (!texture) return null;

  const avifSrcSet = getTextureSrcSet(texture.slug, "avif");
  const webpSrcSet = getTextureSrcSet(texture.slug, "webp");

  if (priority) {
    preload(`/textures/${texture.slug}-360.avif`, {
      as: "image",
      type: "image/avif",
      imageSrcSet: avifSrcSet,
      imageSizes: sizes,
      fetchPriority: "high",
    });
  }

  const [width, height] = texture.previewSize;
  const frameClass =
    variant === "banner"
      ? "texture-frame texture-frame-banner"
      : "texture-frame";

  return (
    <figure className={`texture-figure ${className}`}>
      <div
        className={frameClass}
        style={{ backgroundColor: texture.averageColor }}
      >
        <picture>
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
          <img
            src={`/textures/${texture.slug}-540.webp`}
            alt={texture.alt}
            width={width}
            height={height}
            style={{ objectPosition: texture.objectPosition }}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding={priority ? "sync" : "async"}
          />
        </picture>
      </div>
      <figcaption className="texture-caption">
        <span className="font-medium text-ink">
          {captionPrefix ? `${captionPrefix} — ${texture.title}` : texture.title}
        </span>
      </figcaption>
    </figure>
  );
}
