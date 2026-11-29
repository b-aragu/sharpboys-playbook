import type { SchemaTypeDefinition } from "sanity";
import { editorialPrintType } from "./editorialPrint";
import { insightType } from "./insight";
import { siteSettingsType } from "./siteSettings";
import { topicType } from "./topic";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [editorialPrintType, insightType, topicType, siteSettingsType],
};
