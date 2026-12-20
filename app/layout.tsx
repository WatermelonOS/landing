import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import { Effects, themeScript } from "@/components/effects";
import "./globals.css";
import "./mockup.css";
import "./sections.css";
import "./blog.css";

const sans = Bricolage_Grotesque({ variable: "--font-sans", subsets: ["latin"], axes: ["opsz"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3200";
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Watermelon · the operating system for open source maintainers",
  description:
    "Watermelon groups your repos into workspaces and gives you a crew of sandboxed AI agents that execute, test and review every pull request.",
  openGraph: {
    title: "Watermelon",
    description: "Open source deserves a better operating system.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Watermelon",
    description: "Open source deserves a better operating system.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Effects />
      </body>
    </html>
  );
}
