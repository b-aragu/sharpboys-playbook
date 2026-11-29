import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteName,
    tagline,
    kicker,
    heroTitle,
    heroDescription,
    searchPlaceholder,
    ctaPrimaryLabel,
    ctaPrimaryHref,
    ctaSecondaryLabel,
    ctaSecondaryHref,
    startHereIntro,
    "startHereSlugs": startHereOrder[]->slug.current,
    colophonNote,
    xUrl,
    githubUrl,
    contactEmail,
    seoDefaultTitle,
    seoDefaultDescription
  }
`);

export const TOPICS_QUERY = defineQuery(`
  *[_type == "topic"] | order(order asc){
    "slug": slug.current,
    title,
    description,
    textureSlug,
    order
  }
`);

export const INSIGHTS_QUERY = defineQuery(`
  *[_type == "insight" && status == "published"] | order(publishedAt desc){
    "slug": slug.current,
    title,
    takeaway,
    body,
    "topic": topic->{
      "slug": slug.current,
      title,
      description,
      textureSlug,
      order
    },
    publishedAt,
    lastChecked,
    readingTime,
    textureOverride,
    tweetUrl,
    sources[]{
      title,
      url,
      type,
      date
    },
    faq[]{
      question,
      answer
    },
    "relatedSlugs": related[]->slug.current,
    tags,
    status,
    featured,
    isPlaceholder,
    seoTitle,
    seoDescription
  }
`);

export const INSIGHT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "insight" && slug.current == $slug && status == "published"][0]{
    "slug": slug.current,
    title,
    takeaway,
    body,
    "topic": topic->{
      "slug": slug.current,
      title,
      description,
      textureSlug,
      order
    },
    publishedAt,
    lastChecked,
    readingTime,
    textureOverride,
    tweetUrl,
    sources[]{
      title,
      url,
      type,
      date
    },
    faq[]{
      question,
      answer
    },
    "relatedSlugs": related[]->slug.current,
    tags,
    status,
    featured,
    isPlaceholder,
    seoTitle,
    seoDescription
  }
`);
