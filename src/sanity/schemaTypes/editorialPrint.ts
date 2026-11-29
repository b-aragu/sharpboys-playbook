import { defineField, defineType } from "sanity";

export const editorialPrintType = defineType({
  name: "editorialPrint",
  title: "Kenyan Print",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Print Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 64,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Print Image",
      type: "image",
      options: {
        hotspot: true,
        metadata: ["lqip", "palette"],
      },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "objectPosition",
      title: "Focal Object Position (CSS)",
      type: "string",
      initialValue: "50% 50%",
    }),
    defineField({
      name: "averageColor",
      title: "Average Background Hex",
      type: "string",
      initialValue: "#EAE0D2",
    }),
    defineField({
      name: "credit",
      title: "Artwork Credit",
      type: "string",
      initialValue: "@MohaBiG on X",
    }),
    defineField({
      name: "use",
      title: "Primary Site Placement",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "use",
      media: "image",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled print",
        subtitle: subtitle ? `Use: ${subtitle}` : "Kenyan Print",
        media,
      };
    },
  },
});
