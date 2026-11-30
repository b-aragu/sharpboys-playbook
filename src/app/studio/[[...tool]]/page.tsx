import type { Metadata, Viewport } from "next";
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

export default function StudioPage() {
  return <StudioClient />;
}
