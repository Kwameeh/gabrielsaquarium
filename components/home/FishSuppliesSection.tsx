'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DEFAULT_FISH } from '@/lib/defaultFish';
import { ProductCard } from '@/components/products/ProductCard';
import type { Product } from '@/lib/types';

interface FishSuppliesSectionProps {
  sanityProducts?: Product[];
  badge?: string;
  heading?: string;
  subtitle?: string;
}

export function FishSuppliesSection({
  sanityProducts,
  badge = 'Our Current Collection',
  heading = 'Live Fish, Feeds & Supplies',
  subtitle,
}: FishSuppliesSectionProps = {}) {
  const [filter, setFilter] = useState<'all' | 'fish' | 'supplies'>('all');
  const products = sanityProducts?.length ? sanityProducts : DEFAULT_FISH.slice(0, 6);
  const filtered = products.filter((p) => filter === 'all' || (filter === 'fish' ? p._type === 'fish' : p._type !== 'fish'));

  return (
    <section id="fish" className="py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-primary">{badge}</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mt-1 font-heading">{heading}</h2>
          {subtitle && <p className="text-xs sm:text-sm text-muted-foreground max-w-md mt-2">{subtitle}</p>}
        </div>
        <div className="flex gap-2 p-1.5 bg-muted rounded-full border border-border/50 self-start">
          {([{ id: 'all', label: 'All Items' }, { id: 'fish', label: 'Live Fish' }, { id: 'supplies', label: 'Food & Supplies' }] as const).map((tab) => (
            <button key={tab.id} type="button" aria-pressed={filter === tab.id} onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${filter === tab.id ? 'bg-white text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'}`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div id="supplies" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => <ProductCard key={product._id} product={product} />)}
      </div>
      {!filtered.length && <p className="text-sm text-muted-foreground">Ask us about currently available food and supplies.</p>}
      <div className="mt-8 flex gap-6 text-sm font-semibold text-primary">
        <Link href="/fish">View all fish →</Link>
        <Link href="/supplies">Food & supplies →</Link>
      </div>
    </section>
  );
}
