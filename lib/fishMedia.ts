import { DEFAULT_FISH } from './defaultFish';
import type { Product } from './types';

export function verifiedProductMedia(product: Product | undefined): Product | undefined {
  if (product?._type !== 'fish' || !product.videoUrl?.startsWith('/videos/fish-')) return product;
  const reference = DEFAULT_FISH.find((f) => f._id === product._id || f.stockGroup === product.stockGroup);
  return {
    ...product,
    ...(reference ? { image: reference.image, images: reference.images } : {}),
    videoUrl: reference?.videoUrl || undefined,
    videoFileUrl: undefined,
    mediaRepresentative: true,
  };
}

/** Normalize legacy demo gallery entries to verified reference media, never shop-stock claims. */
export function referenceFishMedia<T extends {
  imageUrl?: string; title: string; subtitle?: string; description?: string;
  videoUrl?: string; type?: string; mediaType?: string; location?: string;
}>(item: T): T {
  const fish = DEFAULT_FISH.find((f) => item.imageUrl === `/images/${f._id}.jpg`);
  if (!fish) return item;
  const videoUrl = fish.videoUrl || undefined;
  return {
    ...item,
    title: fish.title,
    imageUrl: fish.image,
    subtitle: 'Representative media · ask for current stock photos',
    description: 'Reference media, not footage of our current stock. Ask us for current photos, sizes and prices.',
    location: 'Representative media',
    videoUrl,
    ...(item.type ? { type: videoUrl ? 'video' : 'editorial' } : {}),
    ...(item.mediaType ? { mediaType: videoUrl ? 'video' : 'image' } : {}),
  };
}
