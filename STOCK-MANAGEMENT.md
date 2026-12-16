# Adding fish and products

Open `/studio`, sign in, and choose **Products → Fish / Tanks / Feeds / Accessories**.

## Quick Add

1. Enter the name.
2. For fish, select one of the nine **Current fish groups**.
3. Enter a confirmed price in GHS, or leave it blank for **Price on request**.
4. Upload at least one photo you own or have permission to use.
5. Set **Available now / In stock**, then **Publish**.

A custom URL is optional: the website can use the document ID automatically. Video, description, sold-as units, homepage featuring and care specifications are under **More details (optional)**. Do not guess species, adult sizes, tank requirements, prices or guarantees.

For short videos, upload MP4/WebM below 15 MB. Use a dedicated video host for longer videos. For fish-tagged gallery entries, choose the matching current fish group too; old unclassified fish gallery entries are hidden, not deleted.

## Preparing the nine fish drafts safely

```sh
bun run seed                    # Preview only; no uploads or writes
bun run seed:fish --apply        # Creates missing unpublished drafts; requires write token
```

The apply command never deletes or overwrites existing documents and never publishes. Existing groups or legacy seed records are skipped and must be reviewed manually. Drafts start unavailable and not featured; add confirmed prices, actual stock photos and availability before publishing. The koi guppy draft intentionally has no photo and cannot publish until you add one.

Review the nine groups: sharks, goldfish, cleaner fish, Japanese koi, butterfly koi, koi guppy, betta, neon tetra and Oscar. Exact shark and cleaner species still need the owner's confirmation. Old fish are excluded by storefront queries, including detail, featured, related and product-slug queries, without deleting CMS records. New fish must have a supported stock group to appear.

## Reference media

Eight photos were downloaded from Wikimedia Commons, resized and recompressed. Betta and cleaner-fish photos have been upgraded with clearer, more attractive live-fish images. Real koi, goldfish, betta and neon tetra footage was downloaded, trimmed to at most 12 seconds, muted and converted to MP4. Author, original file and licence links are at `/media-credits` (`lib/mediaCredits.ts`). Adaptations remain under the original licences. These are representative media, not this shop's current stock.

The previous koi guppy photo showed another guppy variety. Several previous videos showed other fish, and the Japanese koi clip was animated. Those demo clips are no longer used by the fallback galleries. Legacy product video paths are replaced with the reviewed reference media. Other fish videos remain absent until genuinely matching, licensed footage or shop footage is available. An authentic red-and-white koi guppy photo was downloaded privately for review, but it is not published because commercial reuse permission has not been established. See `research/fish-media/README.md` and the private `contact-sheet.jpg` for the complete nine-fish shortlist and outstanding media.

Do not run the old demo seed scripts against production. They replace sample content across the site and are now disabled unless `ALLOW_DEMO_SEED=true` is explicitly set. Automatic fish/gallery deletion has been removed. Do not import the old `seed-data.ndjson` as a stock update; use the safe draft command instead.

## Checks

```sh
bun run test:stock
npx tsc --noEmit
npm run build
```
