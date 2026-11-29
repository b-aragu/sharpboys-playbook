"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "sharp-boys-playbook",
  title: "Sharp Boys Playbook",
  basePath: "/studio",
  projectId: projectId || "5vp3u0e9",
  dataset: dataset || "production",
  schema,
  plugins: [structureTool({ structure })],
});
