import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";
import { themeInitScript } from "@/lib/theme-script";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jet", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Jamil Malik: Software Engineer and Full Stack Developer building MERN & MEAN applications, React Native apps, offline-first POS suites, AI voice calling bots and VoIP dialer systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · Full Stack Engineer & Voice AI Developer`,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: [
    "Jamil Malik",
    "Full Stack Developer",
    "Software Engineer",
    "MERN Stack",
    "MEAN Stack",
    "React Native",
    "Next.js",
    "AI Voice Bot",
    "Voice AI",
    "VoIP",
    "ViciDial",
    "Soft Switch",
    "POS Software",
    "Shopify Developer",
    "WordPress Developer",
    "Pakistan",
  ],
  authors: [{ name: profile.name, url: profile.socials.linkedin }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title: `${profile.name} · Full Stack Engineer & Voice AI Developer`,
    description,
    siteName: profile.name,
    firstName: profile.firstName,
    lastName: profile.lastName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} · Full Stack Engineer`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#011823",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description,
  url: siteUrl,
  image: `${siteUrl}${profile.photo}`,
  sameAs: [profile.socials.linkedin, profile.socials.github],
  knowsAbout: [
    "MERN Stack", "MEAN Stack", "React Native", "Next.js", "Node.js",
    "AI Voice Bots", "VoIP", "ViciDial", "Shopify", "WordPress",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${jet.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
