import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "@/styles.css";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";

export const metadata: Metadata = {
  title: "Shilpspace — Luxury Furniture & Interiors",
  description:
    "Explore Shilpspace's cinematic collection of luxury furniture, sculptural objects, and architectural interiors.",
  openGraph: {
    title: "Shilpspace — Luxury Furniture & Interiors",
    description:
      "A cinematic collection of premium furniture and architectural interiors.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased selection:bg-[#a66a3f] selection:text-white">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
