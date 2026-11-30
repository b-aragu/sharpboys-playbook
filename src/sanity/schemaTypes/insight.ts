import { defineArrayMember, defineField, defineType } from "sanity";
import { textures } from "@/lib/textures";

const TEXTURE_OPTIONS = textures.map((item) => ({
  title: `${item.title} (${item.slug})`,
  value: item.slug,
}));

export const insightType = defineType({
  name: "insight",
  title: "Insight",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required().min(8).max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "takeaway",
      title: "Direct Takeaway",
      type: "text",
      rows: 3,
      description:
        "A self-contained direct summary shown below the headline, in feeds, and on Open Graph cards.",
      validation: (rule) => rule.required().min(20).max(320),
    }),
    defineField({
      name: "topic",
      title: "Topic",
      type: "reference",
      to: [{ type: "topic" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "lastChecked",
      title: "Last Checked Date",
      type: "date",
      description:
        "Date pricing, limits, links, and local Kenya constraints were last verified. Items older than 90 days appear in 'Needs recheck'.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "readingTime",
      title: "Reading Time (minutes)",
      type: "number",
      initialValue: 5,
      validation: (rule) => rule.required().integer().min(1).max(45),
    }),
    defineField({
      name: "coverPrint",
      title: "Banner Print (Sanity CDN)",
      type: "reference",
      to: [{ type: "editorialPrint" }],
      description: "Optional Kenyan Print override (defaults to the topic's print).",
    }),
    defineField({
      name: "coverImage",
      title: "Custom Cover Image (optional)",
      type: "image",
      options: { hotspot: true, metadata: ["lqip", "palette"] },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      description: "Direct custom Sanity image upload for this article banner.",
    }),
    defineField({
      name: "textureOverride",
      title: "Fallback Texture Slug",
      type: "string",
      description: "Optional local fallback slug if no Sanity print or custom image is set.",
      options: {
        list: TEXTURE_OPTIONS,
      },
    }),
    defineField({
      name: "body",
      title: "Body (Portable Text)",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "External / Internal Link",
                fields: [
                  {
                    name: "href",
                    type: "string",
                    title: "URL",
                    validation: (rule) => rule.required(),
                  },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
          ],
        }),
        defineArrayMember({
          name: "callout",
          title: "Field Note Callout",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              initialValue: "Field note",
            }),
            defineField({
              name: "content",
              title: "Content",
              type: "array",
              of: [
                defineArrayMember({
                  type: "block",
                  styles: [{ title: "Normal", value: "normal" }],
                }),
              ],
            }),
            defineField({
              name: "text",
              title: "Plain Text (optional fallback)",
              type: "text",
              rows: 3,
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "text" },
          },
        }),
        defineArrayMember({
          name: "codeBlock",
          title: "Code / Terminal Snippet",
          type: "object",
          fields: [
            defineField({
              name: "language",
              title: "Language",
              type: "string",
              initialValue: "bash",
            }),
            defineField({
              name: "code",
              title: "Code",
              type: "text",
              rows: 8,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "language", subtitle: "code" },
          },
        }),
        defineArrayMember({
          name: "dataTable",
          title: "Comparison Table",
          type: "object",
          fields: [
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
            defineField({
              name: "headers",
              title: "Column Headers",
              type: "array",
              of: [{ type: "string" }],
              validation: (rule) => rule.required().min(2),
            }),
            defineField({
              name: "rows",
              title: "Rows",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "tableRow",
                  fields: [
                    defineField({
                      name: "cells",
                      title: "Cells",
                      type: "array",
                      of: [{ type: "string" }],
                      validation: (rule) => rule.required(),
                    }),
                  ],
                  preview: {
                    select: { cells: "cells" },
                    prepare({ cells }) {
                      return {
                        title: Array.isArray(cells) ? cells.join(" | ") : "Row",
                      };
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: "caption", headers: "headers" },
            prepare({ title, headers }) {
              return {
                title: title || "Comparison Table",
                subtitle: Array.isArray(headers) ? headers.join(" · ") : "",
              };
            },
          },
        }),
        defineArrayMember({
          name: "videoEmbed",
          title: "Video Clip",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Kicker Label",
              type: "string",
              initialValue: "Field clip",
            }),
            defineField({
              name: "videoFile",
              title: "Uploaded Video (.mp4 / .webm)",
              type: "file",
              options: { accept: "video/mp4,video/webm" },
            }),
            defineField({
              name: "videoUrl",
              title: "Fallback Video URL (optional)",
              type: "url",
            }),
            defineField({
              name: "poster",
              title: "Poster Image (optional)",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({
              name: "aspectRatio",
              title: "Aspect Ratio",
              type: "string",
              options: {
                list: [
                  { title: "Vertical 9:16 (Mobile / X clip)", value: "9/16" },
                  { title: "Landscape 16:9", value: "16/9" },
                ],
              },
              initialValue: "9/16",
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
            defineField({
              name: "sourceUrl",
              title: "Original Post URL (optional)",
              type: "url",
            }),
          ],
          preview: {
            select: { title: "caption", subtitle: "label" },
          },
        }),
      ],
    }),
    defineField({
      name: "tweetUrl",
      title: "Curated Post URL (optional)",
      type: "url",
      description: "Optional plain editorial link to a curated post on X/Twitter.",
    }),
    defineField({
      name: "sources",
      title: "Verified Sources",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "sourceItem",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "type",
              title: "Source Type",
              type: "string",
              options: {
                list: [
                  { title: "Official", value: "official" },
                  { title: "Reference", value: "reference" },
                  { title: "Tool", value: "tool" },
                  { title: "Article", value: "article" },
                ],
              },
              initialValue: "reference",
            }),
            defineField({
              name: "date",
              title: "Date Checked",
              type: "date",
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "url" },
          },
        }),
      ],
    }),
    defineField({
      name: "faq",
      title: "Frequently Asked Questions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "related",
      title: "Related Insights",
      type: "array",
      of: [{ type: "reference", to: [{ type: "insight" }] }],
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Published", value: "published" },
          { title: "Draft", value: "draft" },
          { title: "Archived", value: "archived" },
        ],
        layout: "radio",
      },
      initialValue: "published",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "isPlaceholder",
      title: "Placeholder Seed Content",
      type: "boolean",
      description:
        "Marks seeded example articles clearly in the UI until replaced with field-tested entries.",
      initialValue: false,
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title Override",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description Override",
      type: "text",
      rows: 2,
    }),
  ],
  orderings: [
    {
      title: "Published (newest first)",
      name: "publishedDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
    {
      title: "Oldest Checked (needs recheck)",
      name: "lastCheckedAsc",
      by: [{ field: "lastChecked", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      topicTitle: "topic.title",
      lastChecked: "lastChecked",
      status: "status",
    },
    prepare({ title, topicTitle, lastChecked, status }) {
      return {
        title: title || "Untitled insight",
        subtitle: [
          topicTitle || "No topic",
          lastChecked ? `Checked ${lastChecked}` : "Unchecked",
          status && status !== "published" ? `[${status}]` : null,
        ]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
});
