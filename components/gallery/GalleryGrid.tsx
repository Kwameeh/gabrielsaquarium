'use client';

import { referenceFishMedia } from '@/lib/fishMedia';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play, ArrowUpRight, X, Sparkles, Filter, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { waLink } from '@/lib/whatsapp';

export interface GalleryGridItem {
  id: string;
  title: string;
  category: string;
  mediaType: 'image' | 'video';
  imageUrl: string;
  videoUrl?: string;
  description: string;
  location?: string;
  tankSize?: string;
}

export const FALLBACK_GALLERY_DATA: GalleryGridItem[] = [
  {
    id: 'kasoa-curved-panoramic',
    title: 'Curved Glass Living Room Installation',
    category: 'custom-tanks',
    mediaType: 'image',
    imageUrl: '/images/project-04-hotel-lobby-curved-tank-main.jpg',
    description: 'Heat-bent seamless curved corner glass with high-clarity view, automated lighting schedule, and silent sump filtration.',
    location: 'East Legon, Accra',
    tankSize: '120 x 45 x 65 cm · 350L',
  },
  {
    id: 'japanese-koi-video',
    title: 'Japanese Koi (Nishikigoi) Swimming',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-04-japanese-koi.jpg',
    videoUrl: '/videos/fish-04-japanese-koi.mp4',
    description: 'Vibrant Japanese Koi swimming gracefully in clear conditioned water.',
    location: 'Gabriel Showroom',
    tankSize: 'Pond & Large Tank',
  },
  {
    id: 'butterfly-koi-video',
    title: 'Butterfly Koi (Longfin Koi) in Motion',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-05-butterfly-koi.jpg',
    videoUrl: '/videos/fish-05-butterfly-koi.mp4',
    description: 'Flowing longfin Butterfly Koi with striking ornamental patterns.',
    location: 'Gabriel Showroom',
    tankSize: 'Pond & Large Tank',
  },
  {
    id: 'bala-shark-video',
    title: 'Bala Shark (Freshwater Aquarium Shark)',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-01-shark.jpg',
    videoUrl: '/videos/fish-01-shark.mp4',
    description: 'Sleek silver Bala Shark gliding through a planted freshwater display tank.',
    location: 'Gabriel Stockroom',
    tankSize: '250L+ Freshwater',
  },
  {
    id: 'goldfish-video',
    title: 'Fancy Oranda Goldfish in Tank',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-02-goldfish.jpg',
    videoUrl: '/videos/fish-02-goldfish.mp4',
    description: 'Healthy Fancy Oranda Goldfish actively swimming in clear freshwater.',
    location: 'Gabriel Stockroom',
    tankSize: '100L+ Setup',
  },
  {
    id: 'cleaner-fish-video',
    title: 'Pleco Algae Eater (Cleaner Fish)',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-03-cleaner-fish.jpg',
    videoUrl: '/videos/fish-03-cleaner-fish.mp4',
    description: 'Hardworking bottom cleaner fish keeping aquarium glass and decor clean.',
    location: 'Gabriel Stockroom',
    tankSize: '120L+ Freshwater',
  },
  {
    id: 'guppy-koi-video',
    title: 'Koi Guppy (Kohaku Fancy Guppy)',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-06-guppy-koi.jpg',
    videoUrl: '/videos/fish-06-guppy-koi.mp4',
    description: 'Colorful Koi Guppies swimming in a lush community aquarium.',
    location: 'Gabriel Stockroom',
    tankSize: '30L+ Community',
  },
  {
    id: 'betta-fish-video',
    title: 'Halfmoon Betta Fish Showcase',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-07-betta-fish.jpg',
    videoUrl: '/videos/fish-07-betta-fish.mp4',
    description: 'Vibrant Halfmoon Betta fish displaying full flowing finnage.',
    location: 'Gabriel Stockroom',
    tankSize: 'Nano 27L Cube',
  },
  {
    id: 'neon-tetra-video',
    title: 'Schooling Neon Tetras in Flora',
    category: 'freshwater',
    mediaType: 'video',
    imageUrl: '/images/fish-08-neon-tetra.jpg',
    videoUrl: '/videos/fish-08-neon-tetra.mp4',
    description: 'Healthy community tank with glowing schooling Neon Tetras.',
    location: 'Private Villa',
    tankSize: '100 x 40 x 45 cm',
  },
  {
    id: 'oscar-fish-video',
    title: 'Tiger Oscar Cichlid Showcase',
    category: 'fish',
    mediaType: 'video',
    imageUrl: '/images/fish-09-oscar-fish.jpg',
    videoUrl: '/videos/fish-09-oscar-fish.mp4',
    description: 'Bold, intelligent Tiger Oscar in a large freshwater display aquarium.',
    location: 'Gabriel Stockroom',
    tankSize: '250L+ Setup',
  },
  {
    id: 'kasoa-nature-haven',
    title: 'High-Tech Nature Botanical Aquascape',
    category: 'custom-tanks',
    mediaType: 'image',
    imageUrl: '/images/project-01-living-room-feature-tank-main.jpg',
    description: 'Ultra-clear rimless aquarium custom-built in our workshop with precision beveled 12mm glass joints.',
    location: 'Greater Accra',
    tankSize: '120 x 50 x 50 cm · 300L',
  },
  {
    id: 'living-room-centerpiece-build',
    title: 'Modern Timber Cabinet Living Room Centerpiece',
    category: 'custom-tanks',
    mediaType: 'image',
    imageUrl: '/images/project-06-corner-tank-in-a-family-lounge-main.jpg',
    description: 'Solid moisture-resistant hardwood cabinet with integrated LED lighting hood and hidden piping passages.',
    location: 'East Legon Hills',
    tankSize: '180 x 55 x 70 cm · 693L',
  },
];

// Legacy demo entries are normalized before display.
const CATEGORIES = [
  { id: 'all', label: 'All Media' },
  { id: 'custom-tanks', label: 'Custom Tanks' },
  { id: 'fish', label: 'Live Fish' },
  { id: 'freshwater', label: 'Freshwater Plants' },
  { id: 'video', label: 'Videos Only' },
];

interface GalleryGridProps {
  items?: GalleryGridItem[];
  whatsappNumber?: string;
}

export function GalleryGrid({
  items = FALLBACK_GALLERY_DATA,
  whatsappNumber = '233249384800',
}: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<GalleryGridItem | null>(null);

  const displayList = useMemo(() => (items.length > 0 ? items : FALLBACK_GALLERY_DATA).map(referenceFishMedia), [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return displayList;
    if (activeCategory === 'video') return displayList.filter((item) => item.mediaType === 'video');
    return displayList.filter((item) => item.category === activeCategory);
  }, [activeCategory, displayList]);

  return (
    <>
      {/* Filter Tabs */}
      <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs text-muted-foreground mr-2 hidden sm:inline-flex items-center gap-1 font-medium">
          <Filter className="w-3.5 h-3.5" /> Filter by:
        </span>
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-foreground text-background shadow-xs scale-105'
                  : 'bg-muted hover:bg-muted/80 text-foreground border border-border/50'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredItems.map((item) => (
          <motion.div
            layout
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group relative rounded-3xl overflow-hidden border border-border bg-card shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
          >
            {/* Media Container */}
            <div className="relative aspect-4/3 w-full bg-slate-900 overflow-hidden">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

              {/* Top Badges */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/95 backdrop-blur-md text-[#031A44] shadow-xs">
                  {item.category.replace('-', ' ')}
                </span>
                {item.mediaType === 'video' && (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#0762BF] text-white shadow-xs">
                    <Play className="w-2.5 h-2.5 fill-white stroke-none" />
                    Video
                  </span>
                )}
              </div>

              {/* Bottom Details Overlay */}
              {item.tankSize && (
                <div className="absolute bottom-3 right-3 text-white text-xs">
                  <span className="text-[10px] font-mono opacity-80 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">
                    {item.tankSize}
                  </span>
                </div>
              )}
            </div>

            {/* Text Information */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-foreground text-base group-hover:text-primary transition-colors font-heading leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-primary font-semibold">
                <span>{item.mediaType === 'video' ? 'Play Video' : 'View Full Image'}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox / Video Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-card border border-border rounded-3xl overflow-hidden shadow-2xl text-foreground"
            >
              {/* Media viewer */}
              <div className="relative w-full aspect-16/10 bg-black overflow-hidden">
                {selectedItem.mediaType === 'video' && selectedItem.videoUrl ? (
                  <video
                    src={selectedItem.videoUrl}
                    poster={selectedItem.imageUrl}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Image
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold uppercase tracking-wider text-[10px]">
                    {selectedItem.category.replace('-', ' ')}
                  </span>
                  {selectedItem.tankSize && (
                    <span className="text-muted-foreground font-mono text-[11px]">
                      · {selectedItem.tankSize}
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-bold font-heading text-foreground">
                  {selectedItem.title}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-3 leading-relaxed">
                  {selectedItem.description}
                </p>

                {/* Actions */}
                <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={waLink(
                      whatsappNumber,
                      `Hello Gabriel's Aquarium! I saw "${selectedItem.title}" on your gallery page and would like to discuss a similar build or order.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 py-3 px-5 rounded-xl bg-[#0F7B6C] hover:bg-[#0D6D60] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                    <span>Inquire about this on WhatsApp</span>
                  </a>
                  <Link
                    href="/custom-tanks"
                    onClick={() => setSelectedItem(null)}
                    className="w-full sm:w-auto py-3 px-5 rounded-xl border border-border hover:bg-muted text-foreground text-xs font-semibold text-center transition-colors"
                  >
                    Custom Build Form
                  </Link>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors backdrop-blur-md"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
