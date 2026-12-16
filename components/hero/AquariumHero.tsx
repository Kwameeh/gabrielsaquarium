'use client';

import React from 'react';
import Link from 'next/link';
import { AquariumNavbar } from '@/components/header/AquariumNavbar';
import { AquariumHeroHeadline } from './AquariumHeroHeadline';
import { AquariumRadialGallery } from './AquariumRadialGallery';
import { AquariumFloatingBadge } from './AquariumFloatingBadge';
import { GalleryItemData } from './types';

interface AquariumHeroProps {
  whatsappNumber?: string;
  galleryItems?: GalleryItemData[];
  logo?: any;
  businessName?: string;
  videoUrl?: string;
  settings?: any;
}

export function AquariumHero({
  whatsappNumber = '233249384800',
  galleryItems,
  logo,
  businessName = "Gabriel's Aquarium",
  videoUrl = '/videos/goldfish-reference.mp4',
  settings,
}: AquariumHeroProps) {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[640px] max-h-screen overflow-hidden bg-slate-950 text-white select-none"
    >
      {/* 0. Fullscreen Living Video Background Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          src={videoUrl}
          poster="/images/fish-02-goldfish.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover scale-105 filter saturate-[1.2] brightness-[0.75]"
        />
        {/* Cinematic Vignette & Readability Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/25 to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-[#031A44]/30 pointer-events-none" />
      </div>

      {/* 1. Header Navigation Bar (z-index: 50, smart scroll hide/show) */}
      <AquariumNavbar
        whatsappNumber={whatsappNumber}
        logo={logo}
        businessName={businessName}
      />

      {/* 2. 3D Radial Z-Axis Floating Gallery (commented out per request) */}
      {/* <AquariumRadialGallery items={galleryItems} /> */}

      {/* 3. Centerpiece Hero Headline & Actions (z-index: 20) */}
      <AquariumHeroHeadline
        badge={settings?.heroBadge}
        headline={settings?.heroHeadline}
        subheadline={settings?.heroSubheadline}
        primaryCta={settings?.heroCtaPrimary}
        secondaryCta={settings?.heroCtaSecondary}
        experienceItems={settings?.heroExperienceItems}
      />

      <Link href="/media-credits" className="absolute bottom-6 right-6 z-40 text-[10px] text-white/80 bg-black/40 rounded-full px-3 py-1.5 hover:text-white">
        Representative fish footage · Credits
      </Link>

      {/* 4. Bottom-Left Floating Guarantee Badge (z-index: 40) */}
      <AquariumFloatingBadge
        title={settings?.heroGuaranteeTitle}
        subtitle={settings?.heroGuaranteeText}
      />
    </section>
  );
}

export default AquariumHero;
