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
      initialValue: "Field notes on modern work",
    }),
    defineField({
      name: "kicker",
      title: "Homepage Kicker",
      type: "string",
      initialValue: "Nairobi · Field Notes · Vol. 04",
    }),
    defineField({
      name: "heroTitle",
      title: "Homepage Hero Title",
      type: "string",
      initialValue: "Tools, craft, and remote work — checked against Kenyan reality.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroDescription",
      title: "Homepage Hero Description",
      type: "text",
      rows: 3,
      initialValue:
        "Practical field notes on AI workflows, M-Pesa and USD payouts, freelancing, and the hardware that survives a real week of work in Nairobi.",
    }),
    defineField({
      name: "searchPlaceholder",
      title: "Search Placeholder",
      type: "string",
      initialValue: "Search field notes, tools, M-Pesa, Starlink...",
    }),
    defineField({
      name: "ctaPrimaryLabel",
      title: "Primary CTA Label",
      type: "string",
      initialValue: "Start here",
    }),
    defineField({
      name: "ctaPrimaryHref",
      title: "Primary CTA Href",
      type: "string",
      initialValue: "/start-here",
    }),
    defineField({
      name: "ctaSecondaryLabel",
      title: "Secondary CTA Label",
      type: "string",
      initialValue: "Browse topics",
    }),
    defineField({
      name: "ctaSecondaryHref",
      title: "Secondary CTA Href",
      type: "string",
      initialValue: "/topics",
    }),
    defineField({
      name: "startHereIntro",
      title: "Start Here Intro",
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
      name: "colophonNote",
      title: "Colophon Note",
      type: "text",
      rows: 3,
      initialValue:
        "Independent Kenyan field publication on tools, workflows, and remote work. Source-verified, static-first, zero tracking.",
    }),
    defineField({
      name: "xUrl",
      title: "X / Twitter URL",
      type: "url",
      initialValue: "https://x.com/sharpboyske",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
      initialValue: "https://github.com/sharpboys-ke",
    }),
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      initialValue: "hello@sharpboys.com",
    }),
    defineField({
      name: "seoDefaultTitle",
      title: "Default SEO Title",
      type: "string",
      initialValue: "Sharp Boys Playbook — Field notes on modern work in Kenya",
    }),
    defineField({
      name: "seoDefaultDescription",
      title: "Default SEO Description",
      type: "text",
      rows: 2,
      initialValue:
        "Field-tested notes on AI workflows, M-Pesa & USD payouts, remote work, and hardware — checked against Kenyan reality.",
    }),
  ],
  preview: {
    select: {
      title: "siteName",
      subtitle: "tagline",
    },
  },
});
