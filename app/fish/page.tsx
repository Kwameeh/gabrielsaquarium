'use client';

import React, { useState, useEffect } from 'react';
import { SiteHeader } from '@/components/header/SiteHeader';
import { Footer } from '@/components/home/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { FloatingWhatsApp } from '@/components/whatsapp/FloatingWhatsApp';
import { ProductCard } from '@/components/products/ProductCard';
import { client } from '@/sanity/lib/client';
import { fishQuery } from '@/lib/queries';
import { DEFAULT_FISH } from '@/lib/defaultFish';
import type { Product } from '@/lib/types';
import { ShieldCheck } from 'lucide-react';

export default function FishPage() {
  const [fishList, setFishList] = useState<Product[]>(DEFAULT_FISH);
  const [filter, setFilter] = useState<'all' | 'koi-goldfish' | 'small-fish' | 'large-fish'>('all');

  useEffect(() => {
    client
      .fetch(fishQuery)
      .then((data) => {
        if (data && data.length > 0) {
          setFishList(data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredFish = fishList.filter((f) => {
    const text = `${f.title} ${f.category ?? ''}`.toLowerCase();
    if (filter === 'all') return true;
    if (filter === 'koi-goldfish') return (text.includes('koi') && !text.includes('guppy')) || text.includes('goldfish');
    if (filter === 'small-fish') return text.includes('guppy') || text.includes('tetra') || text.includes('betta');
    if (filter === 'large-fish') return text.includes('shark') || text.includes('oscar') || text.includes('cleaner') || text.includes('pleco');
    return true;
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-24 sm:pt-28 pb-12 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto w-full">
        {/* Page Title */}
        <div className="mb-8">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">
            Our Current Fish Collection
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mt-1 font-heading">
            Live Aquarium &amp; Pond Fish
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-2xl">
            Explore our nine stocked fish groups. Contact us to confirm today's varieties, sizes, prices and availability. Reference photos may differ from the fish currently available.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-border/50">
          {(
            [
              { id: 'all', label: 'All Fish' },
              { id: 'koi-goldfish', label: 'Koi & Goldfish' },
              { id: 'small-fish', label: 'Guppies, Bettas & Tetras' },
              { id: 'large-fish', label: 'Sharks, Cleaners & Oscars' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                filter === tab.id
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'bg-card border border-border text-foreground hover:bg-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Fish Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFish.map((fish) => (
            <ProductCard key={fish._id} product={fish} />
          ))}
        </div>

        {filteredFish.length === 0 && <p className="text-sm text-muted-foreground">No fish in this group at the moment. Ask us about current availability.</p>}

        {/* Care guidance */}
        <div className="mt-16 p-6 rounded-3xl bg-secondary/40 border border-border flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground block text-sm font-semibold mb-0.5">
              Let us help you choose safely
            </strong>
            Tell us your tank or pond size and the fish you already keep. We will help check compatibility and confirm current stock, delivery arrangements and any applicable arrival policy before you order.
          </div>
        </div>
      </main>

      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
    </div>
  );
}
