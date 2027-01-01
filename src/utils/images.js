// Legge TUTTE le immagini della cartella "immagini" (nella radice del repository).
// Astro le ottimizza da solo: le converte in WebP, crea piu' misure e
// aggiunge larghezza/altezza (la pagina non "salta" mentre si carica).
const modules = import.meta.glob(
  '/immagini/**/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG,WEBP,GIF}',
  { eager: true }
);

// Normalizzo gli accenti: i file caricati da Mac possono avere "è" scritta in
// modo diverso da quella nel file dei dati, e non verrebbero trovati.
const norm = (s) => s.normalize('NFC');
const index = new Map();
for (const [key, mod] of Object.entries(modules)) index.set(norm(key), mod.default);

export function getImage(relativePath) {
  const key = norm('/immagini/' + relativePath);
  const img = index.get(key);
  if (!img) {
    const name = relativePath.split('/').pop().toLowerCase();
    const similar = [...index.keys()].filter((k) => k.toLowerCase().includes(name.slice(0, 8))).slice(0, 3);
    throw new Error(
      `\n\n❌ Immagine non trovata: immagini/${relativePath}\n` +
      `   Controlla che il file esista con ESATTAMENTE questo nome (maiuscole, spazi, accenti).\n` +
      (similar.length ? `   File simili trovati: ${similar.join(' | ')}\n` : '') + '\n'
    );
  }
  return img;
}
