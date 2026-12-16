import { defineArrayMember, defineField, type SlugIsUniqueValidator } from 'sanity';

export const PRODUCT_TYPES = ['tank', 'fish', 'feed', 'accessory'] as const;

export const productGroups = [
  { name: 'basics', title: 'Quick Add', default: true },
  { name: 'specs', title: 'More details (optional)' },
];

export const isUniqueAcrossProducts: SlugIsUniqueValidator = async (slug, context) => {
  const { document, getClient } = context;
  const client = getClient({ apiVersion: '2025-01-01' });
  const id = document?._id.replace(/^drafts\./, '');
  const params = { draft: `drafts.${id}`, published: id, slug };
  const query = `!defined(*[_type in ["tank","fish","feed","accessory"] && !(_id in [$draft, $published]) && slug.current == $slug][0]._id)`;
  return await client.fetch(query, params);
};

export const titleField = (title = 'Name') =>
  defineField({ name: 'title', title, type: 'string', group: 'basics', validation: (r) => r.required() });

export const slugField = defineField({
  name: 'slug',
  title: 'Custom URL (optional)',
  type: 'slug',
  group: 'specs',
  description: 'Optional — click "Generate" for a clean link, or leave blank.',
  options: { source: 'title', isUnique: isUniqueAcrossProducts },
});

export const imagesField = defineField({
  name: 'images',
  title: 'Photos',
  type: 'array',
  group: 'basics',
  of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })] })],
  validation: (r) => r.required().min(1),
});

export const videoFileField = defineField({
  name: 'videoFile',
  title: 'Video (optional)',
  type: 'file',
  group: 'specs',
  options: { accept: 'video/mp4,video/webm' },
  description: 'Optional short preview only (up to 15 MB). Use a dedicated video host for longer videos. Upload only footage you own or have permission to use.',
  validation: (rule) => rule.custom(async (value, context) => {
    const ref = value?.asset?._ref;
    if (!ref) return true;
    const asset = await context.getClient({ apiVersion: '2025-01-01' }).fetch<{ size?: number } | null>(
      '*[_id == $id][0]{size}', { id: ref },
    );
    return !asset?.size || asset.size <= 15 * 1024 * 1024 || 'Keep preview clips below 15 MB; use a video host for larger files.';
  }),
});

export const videoUrlField = defineField({
  name: 'videoUrl',
  title: 'Video URL (optional)',
  type: 'url',
  group: 'specs',
  description: 'Optional external video link if not uploading a file above.',
});

export const descriptionField = defineField({ name: 'description', title: 'Short description', type: 'text', rows: 3, group: 'specs' });

export const featuredField = defineField({
  name: 'featured',
  title: 'Show on home page',
  type: 'boolean',
  initialValue: true,
  group: 'specs',
});

export const priceField = defineField({
  name: 'price',
  title: 'Price (GHS, optional)',
  type: 'number',
  group: 'basics',
  description: 'Leave blank to show “Price on request”. Add a confirmed price to enable ordering.',
  validation: (r) => r.positive(),
});

export const inStockField = (title = 'In stock') =>
  defineField({ name: 'inStock', title, type: 'boolean', initialValue: true, group: 'basics' });
