import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServiceWorkerCleanup from "@/components/utils/ServiceWorkerCleanup";
import CatMascot from "@/components/mascot/CatMascot";
import MotionProvider from "@/components/motion/MotionProvider";
import ScrollProgress from "@/components/motion/ScrollProgress";
import { SITE_URL, getStructuredData } from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  title: "Mohd Shariq Osmani | Automation, Full Stack & AI Engineer",
  description:
    "Portfolio of Mohd Shariq Osmani (Shariq Osmani) — Automation Engineer, Full Stack Developer, and AI Engineer building Next.js, n8n, and Flutter systems.",
  keywords: [
    "Mohd Shariq Osmani",
    "Shariq Osmani",
    "Automation Engineer",
    "Full Stack Developer",
    "AI Systems Architect",
    "AI Engineer",
    "Flutter",
    "Next.js",
    "n8n",
    "Workflow Automation",
    "TypeScript",
  ],
  authors: [{ name: "Mohd Shariq Osmani", url: SITE_URL }],
  creator: "Mohd Shariq Osmani",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Mohd Shariq Osmani | Automation, Full Stack & AI Engineer",
    description:
      "I build AI-powered software, n8n multi-agent automation systems, and cross-platform Flutter & Next.js applications.",
    url: SITE_URL,
    siteName: "Mohd Shariq Osmani Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohd Shariq Osmani | Automation, Full Stack & AI Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohd Shariq Osmani | Automation, Full Stack & AI Engineer",
    description:
      "I build AI-powered software, n8n multi-agent automation systems, and cross-platform Flutter & Next.js applications.",
    images: ["/og-image.png"],
    creator: "@mohd_shariq_osmani",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = getStructuredData();

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="bg-black text-white antialiased selection:bg-white selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ServiceWorkerCleanup />
        <MotionProvider>
          <ScrollProgress />
          <SmoothScroll>
            <Header />
            <main className="w-full flex flex-col min-h-screen">{children}</main>
            <Footer />
            <CatMascot variant="floating" />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
