"use client";

import dynamic from "next/dynamic";

const LazyNextStudio = dynamic(
  async () => {
    const [{ NextStudio }, { default: config }] = await Promise.all([
      import("next-sanity/studio"),
      import("../../../sanity.config"),
    ]);
    return function MountedStudio() {
      return <NextStudio config={config} />;
    };
  },
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#101112] font-mono text-xs tracking-wider text-neutral-400">
        Loading Sanity Studio...
      </div>
    ),
  }
);

export function StudioClient() {
  return (
    <div className="fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-[#101112]">
      <LazyNextStudio />
    </div>
  );
}
