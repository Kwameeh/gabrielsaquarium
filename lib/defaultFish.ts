import type { Product } from './types';
import { CURRENT_FISH_IDS, FISH_GROUPS } from './fishStock';

export interface FishSeedItem extends Product {
  _type: 'fish';
  stockGroup: string;
  price: null;
  soldAs: string;
  inStock: boolean;
  featured: boolean;
  image: string;
  images: string[];
  videoUrl: string;
  category: string;
  waterType: 'Freshwater';
  mediaRepresentative: boolean;
}

const details = [
  ['Sharks', 'freshwater-aquarium-shark', 'Sharks', 'Freshwater aquarium sharks. Ask us to confirm the species, adult size, group requirements and suitable tank before ordering.'],
  ['Goldfish', 'goldfish', 'Goldfish', 'Goldfish for spacious, filtered aquariums. Contact us for available varieties, sizes and current prices.'],
  ['Cleaner Fish', 'cleaner-fish', 'Cleaner Fish', 'Ask us which cleaner fish species is available and whether it suits your aquarium. Algae eaters still need appropriate food and regular tank maintenance.'],
  ['Japanese Koi', 'japanese-koi', 'Koi', 'Japanese koi for appropriately sized, well-filtered ponds. Ask about available colours, sizes and pond requirements.'],
  ['Butterfly Koi', 'butterfly-koi', 'Koi', 'Long-finned koi for spacious, well-filtered ponds. Contact us for current colours, sizes and availability.'],
  ['Koi Guppy', 'koi-guppy', 'Guppy', 'Koi-coloured guppies for suitable freshwater aquariums. Request a photo of the current fish and advice on compatible tank mates.'],
  ['Betta Fish', 'betta-fish', 'Betta', 'Colourful betta fish for heated, filtered freshwater aquariums. Keep males separately and ask us about suitable tank mates.'],
  ['Neon Tetra', 'neon-tetra', 'Tetra', 'Small freshwater schooling fish. Keep in groups of at least six in an established aquarium with suitable peaceful tank mates.'],
  ['Oscar Fish', 'oscar-fish', 'Oscar', 'Large freshwater cichlids that need spacious aquariums and strong filtration. Not suitable with small fish; ask about adult size and tank requirements.'],
];

const referenceVideos: Record<string, string> = {
  goldfish: '/videos/goldfish-reference.mp4',
  'japanese-koi': '/videos/koi-reference.mp4',
  betta: '/videos/betta-reference.mp4',
  'neon-tetra': '/videos/neon-tetra-reference.mp4',
};

// No guessed prices, sizes sold, varieties or health guarantees.
// These catalogue entries let customers enquire while the owner completes Studio.
export const DEFAULT_FISH: FishSeedItem[] = details.map(([title, slug, category, description], index) => {
  const id = CURRENT_FISH_IDS[index];
  const image = index === 5 ? '/images/fish-photo-pending.svg' : `/images/${id}.jpg`;
  return {
    _id: id, _type: 'fish', title, slug, category, description,
    stockGroup: FISH_GROUPS[index].value,
    price: null, purchaseType: 'inquire', soldAs: 'each',
    inStock: true, featured: true, waterType: 'Freshwater',
    image, images: [image], videoUrl: referenceVideos[FISH_GROUPS[index].value] || '', mediaRepresentative: true,
  };
});
