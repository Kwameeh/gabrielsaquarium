// Keep the storefront limited to the shop's confirmed fish groups.
// Existing seed IDs remain supported; new Studio entries use stockGroup.
export const FISH_GROUPS = [
  { title: 'Sharks', value: 'sharks' },
  { title: 'Goldfish', value: 'goldfish' },
  { title: 'Cleaner fish', value: 'cleaner-fish' },
  { title: 'Japanese koi', value: 'japanese-koi' },
  { title: 'Butterfly koi', value: 'butterfly-koi' },
  { title: 'Koi guppy', value: 'koi-guppy' },
  { title: 'Betta fish', value: 'betta' },
  { title: 'Neon tetra', value: 'neon-tetra' },
  { title: 'Oscar fish', value: 'oscar' },
] as const;

export const CURRENT_FISH_IDS = [
  'fish-01-shark', 'fish-02-goldfish', 'fish-03-cleaner-fish',
  'fish-04-japanese-koi', 'fish-05-butterfly-koi', 'fish-06-guppy-koi',
  'fish-07-betta-fish', 'fish-08-neon-tetra', 'fish-09-oscar-fish',
];

export const currentFishFilter = `(stockGroup in ${JSON.stringify(FISH_GROUPS.map((g) => g.value))} || _id in ${JSON.stringify(CURRENT_FISH_IDS)})`;
export const storefrontFilter = `(_type != "fish" || ${currentFishFilter})`;
