import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { evaluate, parse } from 'groq-js';
import { DEFAULT_FISH } from '../lib/defaultFish';
import { FISH_GROUPS } from '../lib/fishStock';
import { mediaCredits } from '../lib/mediaCredits';
import { referenceFishMedia, verifiedProductMedia } from '../lib/fishMedia';
import { fishQuery, featuredQuery, productQuery, relatedQuery, allProductSlugsQuery, galleryQuery } from '../lib/queries';

const stock = DEFAULT_FISH.map((fish) => ({ ...fish, slug: { current: fish.slug } }));
const retired = { _id: 'fish-discus-old', _type: 'fish', title: 'Discus', featured: true, slug: { current: 'discus' } };
const newlyAdded = { _id: 'new-studio-fish', _type: 'fish', title: 'New Betta', stockGroup: 'betta', featured: true };
const tank = { _id: 'tank', _type: 'tank', title: 'Tank', slug: { current: 'tank' } };
const dataset = [...stock, retired, newlyAdded, tank];
async function query(source: string, params = {}) {
  return (await evaluate(parse(source), { dataset, params })).get();
}

test('exactly nine confirmed groups with no guessed prices', () => {
  assert.equal(DEFAULT_FISH.length, 9);
  assert.deepEqual(DEFAULT_FISH.map((f) => f.stockGroup), FISH_GROUPS.map((g) => g.value));
  for (const fish of DEFAULT_FISH) {
    assert.equal(fish.price, null);
    assert.equal(fish.purchaseType, 'inquire');
    assert.ok(existsSync(`public${fish.image}`));
    if (fish.videoUrl) assert.ok(existsSync(`public${fish.videoUrl}`));
  }
  assert.match(DEFAULT_FISH[5].image, /photo-pending/);
});

test('every published reference photo and video has a real downloaded file and licence credit', () => {
  const paths = new Set(mediaCredits.map((credit) => credit.localPath));
  assert.equal(paths.size, mediaCredits.length);
  for (const credit of mediaCredits) {
    const data = readFileSync(`public${credit.localPath}`);
    assert.ok(data.length > 5000, credit.localPath);
    assert.ok(credit.author && credit.file && credit.licenseUrl.startsWith('https://creativecommons.org/'));
    if (credit.localPath.endsWith('.jpg')) assert.equal(data.subarray(0, 3).toString('hex'), 'ffd8ff');
    else assert.equal(data.subarray(4, 8).toString(), 'ftyp');
  }
  for (const fish of DEFAULT_FISH) {
    if (!fish.image.endsWith('.svg')) assert.ok(paths.has(fish.image), fish.title);
    if (fish.videoUrl) assert.ok(paths.has(fish.videoUrl), fish.title);
  }
  assert.deepEqual(DEFAULT_FISH.filter((fish) => fish.videoUrl).map((fish) => fish.stockGroup), ['goldfish', 'japanese-koi', 'betta', 'neon-tetra']);
});

test('permission-pending koi guppy photo is kept outside the published catalogue', () => {
  assert.match(DEFAULT_FISH[5].image, /photo-pending/);
  assert.ok(!mediaCredits.some((credit) => credit.localPath.includes('permission-required')));
});

test('retired fish are excluded from listings, homepage, details, related items and sitemap query', async () => {
  for (const [source, params] of [[fishQuery, {}], [featuredQuery, { type: 'fish' }], [relatedQuery, { type: 'fish', slug: 'neon-tetra' }]] as const) {
    const result = await query(source, params);
    assert.ok(result.every((p: { _id: string }) => p._id !== retired._id));
  }
  assert.equal(await query(productQuery, { slug: 'discus' }), null);
  assert.ok(!(await query(allProductSlugsQuery)).some((p: { slug: string }) => p.slug === 'discus'));
  const fish = await query(fishQuery);
  assert.ok(fish.some((p: { _id: string }) => p._id === newlyAdded._id));
  assert.equal(fish.find((p: { _id: string }) => p._id === newlyAdded._id).slug, newlyAdded._id);
  assert.equal((await query(productQuery, { slug: 'tank' }))._id, 'tank');
});

test('fish gallery requires a current group; unrelated gallery entries remain', async () => {
  const data = [
    { _id: 'old-gallery', _type: 'gallery', tags: ['fish'] },
    { _id: 'current-gallery', _type: 'gallery', tags: ['fish'], stockGroup: 'betta' },
    { _id: 'tank-gallery', _type: 'gallery', tags: ['tanks'] },
  ];
  const result = await (await evaluate(parse(galleryQuery), { dataset: data })).get();
  assert.deepEqual(result.map((p: { _id: string }) => p._id).sort(), ['current-gallery', 'tank-gallery']);
});

test('legacy product videos are replaced without overwriting owner stock or prices', () => {
  const fish = DEFAULT_FISH[3];
  const result = verifiedProductMedia({ ...fish, videoUrl: '/videos/fish-04-japanese-koi.mp4', videoFileUrl: 'https://cdn.sanity.io/old-demo.mp4' });
  assert.equal(result?.videoUrl, '/videos/koi-reference.mp4');
  assert.equal(result?.videoFileUrl, undefined);
  const ownMedia = { ...fish, videoUrl: 'https://example.com/actual-stock.mp4' };
  assert.equal(verifiedProductMedia(ownMedia), ownMedia);
});

test('legacy gallery never displays mismatched videos or the wrong guppy', () => {
  for (const fish of DEFAULT_FISH) {
    const result = referenceFishMedia({ title: 'Legacy claim', imageUrl: `/images/${fish._id}.jpg`, videoUrl: `/videos/${fish._id}.mp4`, type: 'video', mediaType: 'video' });
    assert.equal(result.imageUrl, fish.image);
    assert.equal(result.videoUrl, fish.videoUrl || undefined);
    assert.equal(result.mediaType, fish.videoUrl ? 'video' : 'image');
    assert.equal(result.title, fish.title);
  }
});
