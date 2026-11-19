import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: "About Us — Ghana's Premier Aquarium Specialist",
  description:
    "With 12+ years of experience and 1000+ projects delivered, Gabriel's Aquarium crafts living masterpieces across Ghana.",
};
import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '@/components/header/SiteHeader';
import { Footer } from '@/components/home/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { FloatingWhatsApp } from '@/components/whatsapp/FloatingWhatsApp';
import { CheckCircle2 } from 'lucide-react';
import { sanityFetch } from '@/sanity/lib/live';
import { pageQuery, settingsQuery } from '@/lib/queries';
import { urlFor } from '@/sanity/lib/image';
import { PortableText } from 'next-sanity';

export default async function AboutPage() {
  const [{ data: pageData }, { data: settings }] = await Promise.all([
    sanityFetch({ query: pageQuery, params: { slug: 'about' } }).catch(() => ({ data: null })),
    sanityFetch({ query: settingsQuery }).catch(() => ({ data: null })),
  ]);

  const whatsappNumber = settings?.whatsappNumber || '233249384800';

  const defaultFeatures = [
    'Every tank is leak-tested under full water load for 72 hours before dispatch.',
    'Live fish are quarantined in dedicated biosecure systems to guarantee health.',
    'We use only marine-safe non-toxic structural silicone and low-iron glass.',
    'Full after-sales support and scheduled maintenance throughout Ghana.',
  ];

  const features =
    pageData?.features && pageData.features.length > 0
      ? pageData.features.map((f: any) => f.title || f.description || f)
      : defaultFeatures;

  let heroImg = '/images/project-01-living-room-feature-tank-main.jpg';
  if (pageData?.heroImage) {
    try {
      heroImg = urlFor(pageData.heroImage).width(1200).url();
    } catch {}
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 py-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto w-full">
        {/* Intro */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">
            {pageData?.badge || 'Our Story & Craft'}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mt-2 font-heading">
            {pageData?.title || 'Dedicated to the Art of Aquatics in Ghana'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-4 leading-relaxed">
            {pageData?.intro ||
              "Founded with a passion for underwater ecology, Gabriel's Aquarium has grown into Ghana's premier destination for custom curved glass tanks, living coral reefs, and healthy acclimated aquatic life."}
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-border shadow-md">
            <Image
              src={heroImg}
              alt={pageData?.title || "Gabriel's Aquarium Workshop"}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-heading">
              {pageData?.featuresHeading || 'Craftsmanship Without Compromise'}
            </h2>
            <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-4">
              {pageData?.body && pageData.body.length > 0 ? (
                <PortableText value={pageData.body} />
              ) : (
                <p>
                  Based in Ghana, our specialized workshop brings together glass artisans, biological filtration experts, and passionate aquarists. We believe that an aquarium should be more than a tank—it is a living, breathing architectural centerpiece that transforms living and working spaces.
                </p>
              )}
            </div>

            <div className="space-y-3 pt-2">
              {features.map((item: string) => (
                <div key={item} className="flex items-start gap-2.5 text-xs text-foreground/85">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex gap-4">
              <Link
                href="/tanks"
                className="py-3 px-6 rounded-full text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs"
              >
                Browse Our Tanks
              </Link>
              <Link
                href="/custom-tanks"
                className="py-3 px-6 rounded-full text-xs font-semibold bg-secondary text-foreground hover:bg-muted border border-border transition-colors"
              >
                Custom Builds
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer whatsappNumber={whatsappNumber} settings={settings} />
      <CartDrawer whatsappNumber={whatsappNumber} />
      <FloatingWhatsApp number={whatsappNumber} />
    </div>
  );
}
