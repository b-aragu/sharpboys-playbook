import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site Name",
      type: "string",
      initialValue: "Sharp Boys Playbook",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      initialValue:
        "A written record of what actually works: tried, dated, and kept here for anyone to read.",
    }),
    defineField({
      name: "termWord",
      title: "Hero Dictionary Term",
      type: "string",
      initialValue: "sharp boys",
    }),
    defineField({
      name: "termPronunciation",
      title: "Dictionary Pronunciation & Label",
      type: "string",
      initialValue: "/ʃɑːp bɔɪz/  noun, plural, Kenyan slang",
    }),
    defineField({
      name: "termDefinitionOne",
      title: "Definition 1 (first part italicized/emphasized in UI)",
      type: "text",
      rows: 2,
      initialValue:
        "People who move smart: they spot the opening before the crowd does, and test it before they tell anyone.",
    }),
    defineField({
      name: "termDefinitionTwo",
      title: "Definition 2",
      type: "text",
      rows: 2,
      initialValue:
        "Kenyans who test what works in AI, remote work, and automation on the ground, then write it down clearly.",
    }),
    defineField({
      name: "termExampleQuote",
      title: "Dictionary Example Quote",
      type: "string",
      initialValue:
        "“Huyo ni sharp. He tested the payout first, then wrote it all down.”",
    }),
    defineField({
      name: "playbookNounDescription",
      title: "Playbook Sub-definition",
      type: "text",
      rows: 2,
      initialValue:
        "A written record of what actually works: tried, dated, and kept here for anyone to read.",
    }),
    defineField({
      name: "searchPlaceholder",
      title: "Search Placeholder",
      type: "string",
      initialValue: "Search field notes, tools, M-Pesa, Starlink...",
    }),
    defineField({
      name: "ctaPrimaryLabel",
      title: "Hero Primary Button Label",
      type: "string",
      initialValue: "Open the playbook",
    }),
    defineField({
      name: "ctaPrimaryHref",
      title: "Hero Primary Button Href",
      type: "string",
      initialValue: "/insights",
    }),
    defineField({
      name: "heroPrint",
      title: "Homepage Hero Print",
      type: "reference",
      to: [{ type: "editorialPrint" }],
    }),
    defineField({
      name: "methodHeading",
      title: "Homepage Method Heading",
      type: "string",
      initialValue: "Every insight carries the date it was last checked.",
    }),
    defineField({
      name: "methodSummary",
      title: "Homepage Method Summary",
      type: "text",
      rows: 3,
      initialValue:
        "Where a figure isn’t tested directly, we say so and link to its primary source. Older notes are re-checked or flagged so you never act on stale facts without knowing it.",
    }),
    defineField({
      name: "methodPrint",
      title: "Method / Verification Print",
      type: "reference",
      to: [{ type: "editorialPrint" }],
    }),
    defineField({
      name: "insightsIntro",
      title: "Insights Index Intro",
      type: "text",
      rows: 2,
      initialValue:
        "Filter every published field note by topic or keyword—payments, AI workflows, automation, remote platforms, and verification checks.",
    }),
    defineField({
      name: "insightsPrint",
      title: "Insights Page Print",
      type: "reference",
      to: [{ type: "editorialPrint" }],
    }),
    defineField({
      name: "topicsIntro",
      title: "Topics Page Intro",
      type: "text",
      rows: 2,
      initialValue:
        "Six focused shelves, one for each practical part of working, automating, and getting paid online from Kenya.",
    }),
    defineField({
      name: "startHereLead",
      title: "Start Here Lead",
      type: "text",
      rows: 2,
      initialValue:
        "Sharp Boys Playbook is a written record of what actually works in AI, remote work, and automation from Kenya—tested, dated, and kept short on purpose.",
    }),
    defineField({
      name: "startHereIntro",
      title: "Start Here Sequence Intro",
      type: "text",
      rows: 3,
      initialValue:
        "Five notes in order. Read these first to understand what holds up in Kenyan payments, hardware, AI tooling, and remote income before browsing the full archive.",
    }),
    defineField({
      name: "startHereOrder",
      title: "Start Here Recommended Sequence",
      type: "array",
      of: [{ type: "reference", to: [{ type: "insight" }] }],
    }),
    defineField({
      name: "startHerePrint",
      title: "Start Here Print",
      type: "reference",
      to: [{ type: "editorialPrint" }],
    }),
    defineField({
      name: "aboutLead",
      title: "About Page Lead",
      type: "text",
      rows: 2,
      initialValue:
        "Sharp Boys Playbook is an independent field library written and checked from Nairobi.",
    }),
    defineField({
      name: "aboutPrint",
      title: "About Page Print",
      type: "reference",
      to: [{ type: "editorialPrint" }],
    }),
    defineField({
      name: "methodPagePrint",
      title: "Method Page Print",
      type: "reference",
      to: [{ type: "editorialPrint" }],
    }),
    defineField({
      name: "notFoundPrint",
      title: "404 Page Print",
      type: "reference",
      to: [{ type: "editorialPrint" }],
    }),
    defineField({
      name: "artworkCreditHandle",
      title: "Artwork Credit Handle",
      type: "string",
      initialValue: "@MohaBiG",
    }),
    defineField({
      name: "artworkCreditUrl",
      title: "Artwork Credit URL",
      type: "url",
      initialValue: "https://x.com/MohaBiG",
    }),
    defineField({
      name: "colophonNote",
      title: "Footer Disclaimer Note",
      type: "string",
      initialValue: "Results vary; nothing here is financial advice.",
    }),
    defineField({
      name: "xUrl",
      title: "X / Twitter URL",
      type: "url",
      initialValue: "https://x.com/sharpboysplaybook",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
      initialValue: "https://github.com/sharpboysplaybook",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn URL",
      type: "url",
      initialValue: "https://linkedin.com/company/sharpboysplaybook",
    }),
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      initialValue: "hello@sharpboysplaybook.com",
    }),
    defineField({
      name: "seoDefaultTitle",
      title: "Default SEO Title",
      type: "string",
      initialValue: "Sharp Boys Playbook — What actually works in AI & remote work",
    }),
    defineField({
      name: "seoDefaultDescription",
      title: "Default SEO Description",
      type: "text",
      rows: 2,
      initialValue:
        "A written record of what actually works in AI, remote work, and automation for Kenyans. Tried, dated, and verified on the ground.",
    }),
  ],
  preview: {
    select: {
      title: "siteName",
      subtitle: "tagline",
    },
  },
});
