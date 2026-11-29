import type { SchemaTypeDefinition } from "sanity";
import { insightType } from "./insight";
import { siteSettingsType } from "./siteSettings";
import { topicType } from "./topic";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [insightType, topicType, siteSettingsType],
};
