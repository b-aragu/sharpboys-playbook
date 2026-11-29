import Image from "next/image";
import Link from "next/link";

interface ArticleHeaderProps {
  title: string;
  excerpt: string;
  category: { label: string; slug: string };
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  verificationDate?: string;
}

export default function ArticleHeader({
  title,
  excerpt,
  category,
  publishedAt,
  updatedAt,
  readingTime,
  featuredImage,
  featuredImageAlt,
  author,
  verificationDate,
}: ArticleHeaderProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-KE", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <header className="container-narrow py-8 md:py-16">
      {/* Category */}
      <Link
        href={`/categories/${category.slug}`}
        className="inline-flex items-center gap-2 badge badge-blue mb-6"
      >
        {category.label.toUpperCase()}
      </Link>

      {/* Title */}
      <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--fg)] mb-6 leading-tight">
        {title}
      </h1>

      {/* Excerpt */}
      <p className="font-body text-lg md:text-xl text-[var(--fg-muted)] mb-8 leading-relaxed max-w-3xl">
        {excerpt}
      </p>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-4 md:gap-6 font-ui text-sm text-[var(--fg-subtle)]">
        {author && (
          <span className="flex items-center gap-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            SHARPBOYS PLAYBOOK
          </span>
        )}
        <time dateTime={publishedAt} className="font-body">
          PUBLISHED {formatDate(publishedAt).toUpperCase()}
        </time>
        {updatedAt && updatedAt !== publishedAt && (
          <>
            <span aria-hidden="true" className="text-[var(--fg-subtle)]">·</span>
            <time dateTime={updatedAt} className="font-body">
              UPDATED {formatDate(updatedAt).toUpperCase()}
            </time>
          </>
        )}
        {verificationDate && (
          <>
            <span aria-hidden="true" className="text-[var(--fg-subtle)]">·</span>
            <span className="badge badge-success flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              VERIFIED {formatDate(verificationDate).toUpperCase()}
            </span>
          </>
        )}
        <span aria-hidden="true" className="text-[var(--fg-subtle)]">·</span>
        <span className="font-body">{readingTime} MIN READ</span>
      </div>

      {/* Featured Image */}
      {featuredImage && (
        <div className="mt-10 md:mt-16 relative">
          <Image
            src={featuredImage}
            alt={featuredImageAlt || ""}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover rounded-xl"
            style={{ aspectRatio: "16/9" }}
            priority
          />
          {featuredImageAlt && (
            <figcaption className="mt-3 font-ui text-xs text-[var(--fg-subtle)] text-center uppercase tracking-wider">
              {featuredImageAlt}
            </figcaption>
          )}
        </div>
      )}
    </header>
  );
}