export interface MediaCredit {
  label: string;
  author: string;
  file: string;
  localPath: string;
  license: string;
  licenseUrl: string;
  changes?: string;
}

// Source file pages include the original downloads and licence history.
// Only media with checked reuse rights belongs in this public manifest.
export const mediaCredits: MediaCredit[] = [
  { label: 'Shark reference photo (Bala shark)', author: 'H. Zell', file: 'Balantiocheilos melanopterus - Karlsruhe Zoo 02.jpg', localPath: '/images/fish-01-shark.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { label: 'Goldfish reference photo (Oranda)', author: 'Lawrencekhoo', file: 'Orange Oranda.jpg', localPath: '/images/fish-02-goldfish.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { label: 'Cleaner fish reference photo (sailfin pleco)', author: 'AnatolyPm', file: 'Pterygoplichthys gibbiceps in tank.jpg', localPath: '/images/fish-03-cleaner-fish.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { label: 'Japanese koi reference photo', author: 'Asturio Cantabrio', file: 'Ojiya Nishikigoi no Sato ac (3).jpg', localPath: '/images/fish-04-japanese-koi.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { label: 'Butterfly koi reference photo', author: 'Koilover68', file: 'Doitsu Hariwake Hirenaga.jpg', localPath: '/images/fish-05-butterfly-koi.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { label: 'Betta reference photo (Halfmoon)', author: 'Lerdsuwa', file: 'Betta Half Moon.jpg', localPath: '/images/fish-07-betta-fish.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { label: 'Neon tetra reference photo', author: 'Holger Krisp', file: 'Neonsalmler Paracheirodon innesi.jpg', localPath: '/images/fish-08-neon-tetra.jpg', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' },
  { label: 'Oscar reference photo', author: 'Jón Helgi Jónsson (Amything)', file: 'Astronotus ocellatus.jpg', localPath: '/images/fish-09-oscar-fish.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { label: 'Goldfish reference video', author: 'Jelene Morris', file: 'Goldfish in a tank.webm', localPath: '/videos/goldfish-reference.mp4', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
  { label: 'Koi reference video', author: 'The Nature Box', file: 'Koi carp in a park.webm', localPath: '/videos/koi-reference.mp4', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
  { label: 'Betta reference video', author: 'FalkinsOG', file: 'Betta fish in aquarium.webm', localPath: '/videos/betta-reference.mp4', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', changes: 'Adaptation: seconds 30–42, top glare cropped, resized, audio removed and converted to MP4.' },
  { label: 'Neon tetra reference video', author: 'The Nature Box', file: 'Neon tetra (Paracheirodon innesi) in an aquarium.webm', localPath: '/videos/neon-tetra-reference.mp4', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
];
