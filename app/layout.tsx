import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { draftMode } from "next/headers";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { SanityLive } from "@/sanity/lib/live";
import { VisualEditing } from "@/components/sanity/VisualEditing";
import { DraftModeBanner } from "@/components/sanity/DraftModeBanner";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://gabrielsaquarium.com"),
  title: {
    default: "Gabriel's Aquarium — Your Space Deserves a Living Masterpiece",
    template: "%s | Gabriel's Aquarium",
  },
  description:
    "Ghana's premier aquarium specialist. Custom-crafted aquariums and living reefs, designed to transform your space. 19+ years of experience, 170+ projects delivered, and fast turnaround times across Greater Accra and Ghana.",
  keywords: [
    "aquarium Ghana",
    "curved glass fish tanks Accra",
    "custom aquarium builder Ghana",
    "living reef aquariums Ghana",
    "buy live fish Ghana",
    "koi fish Accra",
    "betta goldfish neon tetra oscar Ghana",
    "aquarium maintenance service Ghana",
    "Gabriel's Aquarium",
    "living masterpiece aquarium Ghana",
  ],
  authors: [{ name: "Gabriel's Aquarium" }],
  creator: "Gabriel's Aquarium",
  publisher: "Gabriel's Aquarium",
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: "https://gabrielsaquarium.com",
    title: "Gabriel's Aquarium — Your Space Deserves a Living Masterpiece",
    description:
      "Custom-crafted aquariums and living reefs, designed to transform your space. 19+ years of experience, 170+ projects delivered, and fast turnaround times across Ghana.",
    siteName: "Gabriel's Aquarium",
    images: [
      {
        url: "/images/og-image.jpg",
        secureUrl: "https://gabrielsaquarium.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Gabriel's Aquarium — Your Space Deserves a Living Masterpiece",
      },
      {
        url: "/images/og-image.png",
        secureUrl: "https://gabrielsaquarium.com/images/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Gabriel's Aquarium — Your Space Deserves a Living Masterpiece",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel's Aquarium — Your Space Deserves a Living Masterpiece",
    description:
      "Custom-crafted aquariums and living reefs, designed to transform your space. 19+ years of experience, 170+ projects delivered, and fast turnaround times across Ghana.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} scroll-smooth antialiased selection:bg-highlight selection:text-highlight-foreground`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans">
        <LocalBusinessJsonLd />
        {children}
        <SanityLive />
        {isDraftMode && (
          <>
            <VisualEditing />
            <DraftModeBanner />
          </>
        )}
      </body>
    </html>
  );
}
