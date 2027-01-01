// Costruisce indirizzi corretti sia con base "/website" sia senza base.
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const p = String(path).replace(/^\/+/, '');
  return `${base}/${p}`;
};
// Indirizzo completo (https://...), per canonical, sitemap, anteprime social
export const absolute = (path = '') => new URL(url(path), import.meta.env.SITE).href;
