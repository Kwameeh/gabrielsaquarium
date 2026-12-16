import Link from 'next/link';
import type { Metadata } from 'next';
import { mediaCredits } from '@/lib/mediaCredits';

export const metadata: Metadata = { title: "Media Credits | Gabriel's Aquarium" };

export default function MediaCreditsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <Link href="/" className="text-primary underline text-sm">← Back to the aquarium</Link>
      <h1 className="font-heading text-3xl font-bold mt-8 mb-4">Fish media credits</h1>
      <p className="text-muted-foreground mb-8">These are representative photos and footage of real fish, not images of our current stock. Specific varieties, colours and sizes may differ. Please request current stock photos before ordering. The photographers do not endorse our shop.</p>
      <ul className="space-y-6">
        {mediaCredits.map((credit) => (
          <li key={credit.file} className="border-b border-border pb-5">
            <h2 className="font-semibold">{credit.label}</h2>
            <p className="text-sm mt-1">{credit.author} · <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(credit.file)}`}>Original on Wikimedia Commons</a> · <a className="underline" href={credit.licenseUrl}>{credit.license}</a></p>
            <p className="text-sm text-muted-foreground mt-1">{credit.changes || (credit.file.endsWith('.webm') ? 'Adaptation: first 12 seconds, resized, audio removed and converted to MP4.' : 'Adaptation: resized and recompressed for the web; display may crop the image.')} Adaptations retain the original licence.</p>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground mt-8">Koi guppy: a shop photo is still needed. We do not substitute another guppy variety. The photo-pending graphic was created for this website.</p>
    </main>
  );
}
