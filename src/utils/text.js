// Trasforma i testi di works.json / series.json in HTML sicuro.
//  - Link:        [testo del link](https://indirizzo.it)
//  - Paragrafi:   due "a capo" di fila, cioe' \n\n dentro il testo
//  - A capo semplice: \n
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

// Restituisce un elenco di paragrafi gia' in HTML (da usare con set:html)
export function paragraphs(text) {
  return String(text || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) =>
      esc(p)
        .replace(LINK, '<a href="$2" target="_blank" rel="noopener">$1</a>')
        .replace(/\n/g, '<br>')
    );
}

// Testo senza link ne' formattazione (per Google e per le anteprime)
export function plain(text) {
  return String(text || '').replace(LINK, '$1').replace(/\s*\n+\s*/g, ' ').trim();
}
