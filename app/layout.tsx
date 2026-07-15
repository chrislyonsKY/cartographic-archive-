import type { Metadata } from "next";
import "./globals.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "The Cartographic Archive | Nearly Five Millennia of Mapmaking",
  description:
    "An illustrated journey through the history of cartography, from Babylonian clay maps and manuscript worlds to surveying, satellite imagery, and modern GIS.",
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
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
