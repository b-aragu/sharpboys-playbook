import { createClient } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

const serverReadToken =
  typeof window === "undefined" ? process.env.SANITY_API_READ_TOKEN : undefined;

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      token: serverReadToken,
      perspective: "published",
      timeout: 25000,
      maxRetries: 2,
    })
  : null;
