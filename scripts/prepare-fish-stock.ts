/** Dry-run by default. --apply creates unpublished drafts only; never overwrites or deletes. */
import { createClient } from '@sanity/client';
import { createReadStream } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import { DEFAULT_FISH } from '../lib/defaultFish';

const apply = process.argv.includes('--apply');
console.log(apply ? 'Creating missing fish as UNPUBLISHED drafts.' : 'PREVIEW ONLY — no uploads or CMS changes.');
for (const fish of DEFAULT_FISH) console.log(`  ${fish.title}: price on request; group=${fish.stockGroup}; representative media`);

async function main() {
  if (!apply) return;
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  const token = process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_TOKEN || process.env.SANITY_AUTH_TOKEN;
  if (!projectId || !dataset || !token) throw new Error('Set Sanity project, dataset and a write token in .env.local.');
  const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false, perspective: 'raw' });
  for (const fish of DEFAULT_FISH) {
    const existing = await client.fetch<string[]>(
      '*[_type == "fish" && (stockGroup == $group || _id in [$legacy, $draft])]._id',
      { group: fish.stockGroup, legacy: fish._id, draft: `drafts.${fish._id}` },
    );
    if (existing.length) {
      console.log(`Skipped ${fish.title}: existing documents preserved (${existing.join(', ')}). Review in Studio.`);
      continue;
    }
    const pendingPhoto = fish.stockGroup === 'koi-guppy';
    const image = pendingPhoto ? null : await client.assets.upload('image', createReadStream(resolve('public', fish.image.slice(1))), { filename: fish.image.split('/').pop() });
    // Preview videos stay self-hosted; do not upload playback videos to Sanity's file CDN.
    await client.create({
      _id: `drafts.${randomUUID()}`, _type: 'fish',
      title: fish.title, slug: { _type: 'slug', current: fish.slug },
      stockGroup: fish.stockGroup, category: fish.category,
      description: fish.description, soldAs: 'each', waterType: 'Freshwater',
      inStock: false, featured: false, mediaRepresentative: true,
      ...(image ? { images: [{ _type: 'image', _key: randomUUID(), asset: { _type: 'reference', _ref: image._id }, alt: `${fish.title} — representative photo, not current stock` }] } : {}),
    });
    console.log(`Created draft: ${fish.title}${pendingPhoto ? ' — add a genuine koi guppy photo before publishing' : ''}`);
  }
  console.log('Review prices, availability, species and media in Studio, then publish each draft manually. No published documents were changed.');
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
