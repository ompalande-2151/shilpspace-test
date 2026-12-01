"use client";

import dynamic from "next/dynamic";
import "@designcodeio/threeui/style.css";

function PageLoader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070a] text-[#eee9df]">
      <div className="relative mb-6 h-24 w-24 animate-pulse">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/shilpspace%20icon%20png.png"
          alt="Shilpspace"
          className="h-full w-full object-contain drop-shadow-[0_0_16px_rgba(166,106,63,0.35)]"
        />
      </div>
      <div className="mb-4 text-xs tracking-[0.45em] text-[#c4b9a8]">
        SHILPSPACE / INTERIORS
      </div>
      <div className="relative h-[1px] w-48 overflow-hidden bg-white/15">
        <div className="h-full w-full origin-left animate-pulse bg-[#eee9df]" />
      </div>
      <span className="mt-4 text-xs tracking-wider text-[#8f8475]">
        Composing the collection...
      </span>
    </div>
  );
}

const KageLandingPage = dynamic(
  () =>
    import("@designcodeio/threeui/components/KageLandingPage").then(
      (mod) => mod.KageLandingPage
    ),
  {
    ssr: false,
    loading: () => <PageLoader />,
  }
);

export default function HomePage() {
  return (
    <main className="h-screen w-full overflow-hidden bg-background">
      <h1 className="sr-only">Shilpspace Luxury Furniture and Interiors</h1>
      <KageLandingPage
        className="h-full w-full"
        headingFont="onest"
        bodyFont="onest"
        primaryColor="#a66a3f"
      />
    </main>
  );
}
