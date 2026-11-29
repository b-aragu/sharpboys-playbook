import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { StudioClient } from "@/components/sanity/StudioClient";

export const metadata: Metadata = {
  title: "Studio | Sharp Boys Playbook",
  referrer: "same-origin",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return [{ tool: [] }];
}

async function StudioDynamicMarker() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <StudioClient />
      <Suspense fallback={null}>
        <StudioDynamicMarker />
      </Suspense>
    </>
  );
}
