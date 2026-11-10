import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site-url";
import { site } from "@/lib/site-config";
import { dict } from "@/lib/translations";
import { Inter, JetBrains_Mono, Vazirmatn } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ChatWidget } from "@/components/chatbot/chat-widget";
import { LanguageProvider } from "@/components/site/language-context";
import { CursorColorProvider } from "@/components/site/cursor-color";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Vazirmatn is a high-quality Arabic-script font widely used for Farsi.
const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const TITLE = "Brains — the AI that lives next to your cursor | Mac & Windows";
const DESCRIPTION =
  "Brains is a free AI buddy for Mac and Windows. Hold a key and ask out loud: it sees your screen, talks back, labels devices on a 2D whiteboard, builds 3D models, reads and fills PDF, Word and Excel files, and solves exams step by step. English and Persian.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Brains",
  },
  description: DESCRIPTION,
  keywords: [
    "Brains", "Brains Balance", "Brains AI", "AI assistant for Mac", "AI assistant for Windows", "desktop AI buddy",
    "screen AI assistant", "voice AI assistant", "AI that sees your screen", "AI whiteboard", "AI 3D model viewer",
    "image to 3D", "AI exam solver", "math homework helper", "fill PDF forms with AI", "AI document reader",
    "AI for students", "Persian AI assistant", "دستیار هوش مصنوعی", "هوش مصنوعی برای مک", "هوش مصنوعی برای ویندوز", "حل امتحان با هوش مصنوعی",
  ],
  authors: [{ name: "Brains Balance", url: SITE_URL }],
  creator: "Brains Balance",
  publisher: "Brains Balance",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  alternates: { canonical: "/" },
  icons: {
    icon: "/logo.svg",
    apple: "/brains-logo.png",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Brains",
    type: "website",
    locale: "en_US",
    alternateLocale: ["fa_IR"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  category: "technology",
  applicationName: "Brains",
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured data for search engines: the app, its prices, the
  // company, the site and the FAQ (straight from the English copy).
  const launch = (n: number) => (n / 2).toFixed(2);
  const plans = dict.en.pricing.plans;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "Brains",
        description: DESCRIPTION,
        applicationCategory: "ProductivityApplication",
        applicationSubCategory: "AI assistant",
        operatingSystem: "macOS 14.2 or newer, Windows 10 or newer",
        url: SITE_URL,
        downloadUrl: [site.downloads.mac, site.downloads.windows],
        softwareVersion: "2.4.0",
        fileSize: "922MB",
        image: `${SITE_URL}/opengraph-image`,
        inLanguage: ["en", "fa"],
        offers: plans.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: p.price ? launch(p.price) : "0",
          priceCurrency: "USD",
          ...(p.price ? { priceSpecification: { "@type": "UnitPriceSpecification", price: launch(p.price), priceCurrency: "USD", unitText: "MONTH", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } } : {}),
        })),
        featureList: [
          "Talk to your screen with your voice",
          "2D whiteboard: labels devices, diagrams, tables, graphs",
          "3D models you can spin, click and explode; circle any object to make it 3D",
          "Read, summarize and fill PDF, Word, Excel and PowerPoint files",
          "Exam solver with printable answer sheets",
          "Specialist buddies, background research jobs and memory",
          "English and Persian",
        ],
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "Brains Balance",
        url: SITE_URL,
        logo: `${SITE_URL}/brains-logo.png`,
        email: site.email,
        sameAs: Object.values(site.social),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Brains",
        inLanguage: ["en", "fa"],
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: dict.en.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body
        className={`${inter.variable} ${jetbrains.variable} ${vazirmatn.variable} antialiased bg-background text-foreground`}
        style={{ fontFeatureSettings: '"cv01","cv02","cv03","cv04","ss01"' }}
      >
        <LanguageProvider>
          <CursorColorProvider>
            {children}
            <Toaster />
            <ChatWidget />
          </CursorColorProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
