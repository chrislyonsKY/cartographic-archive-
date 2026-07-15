import type { Metadata } from "next";
import "./globals.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: {
    default: "The Cartographic Archive | How Maps Became Systems",
    template: "%s | The Cartographic Archive",
  },
  description:
    "A source-led digital exhibition tracing cartography from early survey diagrams and manuscript worlds to remote sensing and modern GIS.",
  applicationName: "The Cartographic Archive",
  keywords: ["cartography", "map history", "GIS", "historical maps", "digital exhibition"],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chrislyonsky.github.io/cartographic-archive-/",
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: `${assetBasePath}/favicon.svg`,
    shortcut: `${assetBasePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
