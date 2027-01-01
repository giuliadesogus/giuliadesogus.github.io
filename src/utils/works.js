import rawWorks from '../data/works.json';
import series from '../data/series.json';

export const categoryLabel = {
  ink: { it: 'Inchiostro', en: 'Inks' },
  printmaking: { it: 'Incisione', en: 'Printmaking' },
  artistbook: { it: "Libro d'artista", en: "Artist's book" },
};

// Riga con tecnica, misure e anno, es. "Inchiostro su carta / Ink on paper, 51x37 cm, 2025"
export function detailsLine(w) {
  const tech = [w.technique_it, w.technique_en].filter(Boolean).join(' / ');
  return [tech, w.size, w.year].filter(Boolean).join(', ');
}

// Testo alternativo (alt) di ogni immagine
export function altFor(w, i) {
  if (i === 0) return w.alt;
  if (w.alt_extra && w.alt_extra[i - 1]) return w.alt_extra[i - 1];
  return `${w.title} di Giulia Desogus – vista ${i + 1} di ${w.images.length}`;
}

// "category" in works.json puo' essere una sola categoria ("ink")
// oppure piu' categorie (["printmaking", "artistbook"]). Qui le rendo sempre un elenco.
const works = rawWorks.map((w) => ({
  ...w,
  categories: [].concat(w.category).flatMap((c) => String(c).split(/[\s,]+/)).filter(Boolean),
}));

export const allWorks = works;
export const getSeries = (slug) => (slug ? series[slug] : undefined);
export const allSeries = Object.entries(series).map(([slug, s]) => ({ slug, ...s }));
export const worksOfSeries = (slug) => works.filter((w) => w.series === slug);
