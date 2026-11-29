import { defineField, defineType } from "sanity";
import { textures } from "@/lib/textures";

const TEXTURE_OPTIONS = textures.map((item) => ({
  title: `${item.title} (${item.slug})`,
  value: item.slug,
}));

export const topicType = defineType({
  name: "topic",
  title: "Topic",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required().min(2).max(60),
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
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: "textureSlug",
      title: "Woodblock Texture",
      type: "string",
      description: "Mapped woodblock print from content/texture-manifest.json.",
      options: {
        list: TEXTURE_OPTIONS,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "textureSlug",
      order: "order",
    },
    prepare({ title, subtitle, order }) {
      return {
        title: `${order ?? "-"}. ${title ?? "Untitled"}`,
        subtitle: subtitle ? `Texture: ${subtitle}` : "No texture mapped",
      };
    },
  },
});
