import { Topic } from "./types";

export const topics: Topic[] = [
  {
    slug: "ai-videos",
    title: "AI videos",
    description: "Making, editing and posting video with AI tools on Kenyan internet.",
    textureSlug: "nairobi-after-dark",
    order: 1,
  },
  {
    slug: "remote-work",
    title: "Remote work",
    description: "Finding, applying for and doing work for people abroad from Kenya.",
    textureSlug: "ngong-wind",
    order: 2,
  },
  {
    slug: "automation",
    title: "Automation",
    description: "Small systems and free tools that do the repeating parts for you.",
    textureSlug: "nairobi-architecture",
    order: 3,
  },
  {
    slug: "payments",
    title: "Payments",
    description: "How money reaches Kenya, and what it costs on the way.",
    textureSlug: "tana-delta-channels",
    order: 4,
  },
  {
    slug: "freelancing",
    title: "Freelancing",
    description: "Finding clients, positioning your work, and getting paid.",
    textureSlug: "lamu-sails",
    order: 5,
  },
  {
    slug: "scam-watch",
    title: "Scam watch",
    description: "What to check before you trust an offer or share an ID.",
    textureSlug: "mombasa-waterline",
    order: 6,
  },
];

const topicMap = new Map(topics.map((t) => [t.slug, t]));

export function getTopic(slug: string): Topic | undefined {
  return topicMap.get(slug);
}

export function getAllTopics(): Topic[] {
  return [...topics].sort((a, b) => a.order - b.order);
}

export const legacyCategorySlugMap: Record<string, string> = {
  "ai-and-creation": "ai-videos",
  "remote-work": "remote-work",
  automation: "automation",
  "digital-skills": "freelancing",
  "tools-and-resources": "ai-videos",
  "money-and-opportunities": "payments",
};
