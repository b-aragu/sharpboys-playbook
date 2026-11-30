import { defineQuery } from "next-sanity";

const PRINT_FIELDS = `{
  "slug": slug.current,
  title,
  "imageUrl": image.asset->url,
  "lqip": image.asset->metadata.lqip,
  "width": image.asset->metadata.dimensions.width,
  "height": image.asset->metadata.dimensions.height,
  "alt": image.alt,
  objectPosition,
  averageColor
}`;

export const PRINTS_QUERY = defineQuery(`
  *[_type == "editorialPrint"] | order(title asc)${PRINT_FIELDS}
`);

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteName,
    tagline,
    termWord,
    termPronunciation,
    termDefinitionOne,
    termDefinitionTwo,
    termExampleQuote,
    playbookNounDescription,
    searchPlaceholder,
    ctaPrimaryLabel,
    ctaPrimaryHref,
    "heroPrint": heroPrint->${PRINT_FIELDS},
    methodHeading,
    methodSummary,
    "methodPrint": methodPrint->${PRINT_FIELDS},
    insightsIntro,
    "insightsPrint": insightsPrint->${PRINT_FIELDS},
    topicsIntro,
    startHereLead,
    startHereIntro,
    "startHereSlugs": startHereOrder[]->slug.current,
    "startHerePrint": startHerePrint->${PRINT_FIELDS},
    aboutLead,
    "aboutPrint": aboutPrint->${PRINT_FIELDS},
    "methodPagePrint": methodPagePrint->${PRINT_FIELDS},
    "notFoundPrint": notFoundPrint->${PRINT_FIELDS},
    artworkCreditHandle,
    artworkCreditUrl,
    colophonNote,
    xUrl,
    githubUrl,
    linkedinUrl,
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
    order,
    _updatedAt,
    "print": print->${PRINT_FIELDS}
  }
`);

export const INSIGHTS_QUERY = defineQuery(`
  *[_type == "insight" && status == "published"] | order(publishedAt desc){
    "slug": slug.current,
    title,
    takeaway,
    body[]{
      ...,
      _type == "videoEmbed" => {
        ...,
        "resolvedVideoUrl": videoFile.asset->url,
        "resolvedPosterUrl": poster.asset->url
      }
    },
    "topic": topic->{
      "slug": slug.current,
      title,
      description,
      textureSlug,
      order,
      "print": print->${PRINT_FIELDS}
    },
    publishedAt,
    lastChecked,
    _updatedAt,
    readingTime,
    textureOverride,
    "coverPrint": select(
      defined(coverImage.asset) => {
        "slug": slug.current,
        "title": title,
        "imageUrl": coverImage.asset->url,
        "lqip": coverImage.asset->metadata.lqip,
        "width": coverImage.asset->metadata.dimensions.width,
        "height": coverImage.asset->metadata.dimensions.height,
        "alt": coverImage.alt,
        "objectPosition": "50% 50%",
        "averageColor": "#EDE2D0"
      },
      defined(coverPrint) => coverPrint->${PRINT_FIELDS}
    ),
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
