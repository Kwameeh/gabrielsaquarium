import { defineField, defineType } from 'sanity';
import { FISH_GROUPS } from '../../lib/fishStock';
import {
  descriptionField,
  featuredField,
  imagesField,
  inStockField,
  priceField,
  productGroups,
  slugField,
  titleField,
  videoFileField,
  videoUrlField,
} from './productFields';

export const fish = defineType({
  name: 'fish',
  title: 'Fish',
  type: 'document',
  groups: productGroups,
  fields: [
    titleField('Fish name'),
    defineField({
      name: 'stockGroup',
      title: 'Current fish group',
      type: 'string',
      group: 'basics',
      description: 'Choose one of the nine groups currently stocked. Only these groups appear in the shop.',
      options: { list: FISH_GROUPS.map((group) => ({ ...group })) },
      validation: (rule) => rule.required(),
    }),
    priceField,
    soldAsField(),
    inStockField('Available now'),
    imagesField,
    videoFileField,
    descriptionField,
    featuredField,
    slugField,

    // Optional details & specs
    defineField({
      name: 'mediaRepresentative',
      title: 'Photos/video are representative (not current stock)',
      type: 'boolean',
      group: 'specs',
      initialValue: false,
      description: 'Turn on for licensed reference media. Use your own current-stock photos whenever possible; confirm reuse rights and provide credits for external media.',
    }),
    defineField({
      name: 'category',
      title: 'Fish group',
      type: 'string',
      group: 'specs',
      options: {
        list: ['Sharks', 'Goldfish', 'Cleaner Fish', 'Koi', 'Guppy', 'Betta', 'Tetra', 'Oscar'],
      },
    }),
    defineField({ name: 'scientificName', title: 'Scientific name', type: 'string', group: 'specs' }),
    defineField({
      name: 'waterType',
      title: 'Water type',
      type: 'string',
      group: 'specs',
      initialValue: 'Freshwater',
      options: { list: ['Freshwater', 'Marine', 'Brackish'], layout: 'radio' },
    }),
    defineField({
      name: 'careLevel',
      title: 'Care level',
      type: 'string',
      group: 'specs',
      initialValue: 'Easy',
      options: { list: ['Easy', 'Moderate', 'Advanced'], layout: 'radio' },
    }),
    defineField({
      name: 'temperament',
      type: 'string',
      group: 'specs',
      options: { list: ['Peaceful', 'Semi-aggressive', 'Aggressive'], layout: 'radio' },
    }),
    defineField({
      name: 'diet',
      type: 'string',
      group: 'specs',
      options: { list: ['Omnivore', 'Carnivore', 'Herbivore'], layout: 'radio' },
    }),
    defineField({ name: 'adultSizeCm', title: 'Adult size (cm)', type: 'number', group: 'specs' }),
    defineField({
      name: 'sizeSold',
      title: 'Size you sell at',
      type: 'string',
      group: 'specs',
      description: 'e.g. "3 to 4 cm"',
    }),
    defineField({ name: 'minTankLitres', title: 'Minimum tank size (litres)', type: 'number', group: 'specs' }),
    defineField({
      name: 'waterConditions',
      title: 'Water conditions',
      type: 'string',
      group: 'specs',
      description: 'e.g. "24 to 28 °C, pH 6.5 to 7.5"',
    }),
    defineField({
      name: 'compatibility',
      type: 'text',
      rows: 3,
      group: 'specs',
      description: 'Tank mates and group size, e.g. "Peaceful. Keep in groups of 6 or more."',
    }),
    videoUrlField,
    defineField({
      name: 'reefSafe',
      title: 'Reef safe',
      type: 'string',
      group: 'specs',
      options: { list: ['Yes', 'With caution', 'No'], layout: 'radio' },
      hidden: (context) => (context.document as Record<string, unknown> | undefined)?.waterType !== 'Marine',
    }),
  ],
  preview: {
    select: { title: 'title', price: 'price', inStock: 'inStock', media: 'images.0' },
    prepare({ title, price, inStock, media }) {
      const priceStr = typeof price === 'number' ? `GHS ${price}` : 'No price';
      const stockStr = inStock === false ? 'Out of stock' : 'Available';
      return {
        title: title ?? 'Untitled Fish',
        subtitle: `${priceStr} · ${stockStr}`,
        media,
      };
    },
  },
});

function soldAsField() {
  return defineField({
    name: 'soldAs',
    title: 'Sold as',
    type: 'string',
    group: 'specs',
    initialValue: 'each',
    description: 'Shown after the price: "each", "per pair", "group of 6"',
  });
}
