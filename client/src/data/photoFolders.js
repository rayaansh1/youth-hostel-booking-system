// Photos dropped into src/assets/images/hero and src/assets/images/rooms/<id>/
// are picked up automatically. See assets/images/README.md.
const heroCtx = require.context('../assets/images/hero', false, /\.(jpe?g|png|webp)$/i);
const roomCtx = require.context('../assets/images/rooms', true, /\.(jpe?g|png|webp)$/i);

const sorted = (keys) => keys.slice().sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

export const HERO_EXTRA = sorted(heroCtx.keys()).map((k) => heroCtx(k));

export function extraPhotos(id) {
  const prefix = `./${id}/`;
  return sorted(roomCtx.keys().filter((k) => k.startsWith(prefix))).map((k) => roomCtx(k));
}

// Photos in the folder replace the built-in defaults; with none, the defaults stay.
export function withPhotos(defaults, id) {
  const extra = extraPhotos(id);
  return extra.length ? extra : defaults;
}
