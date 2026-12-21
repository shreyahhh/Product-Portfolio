/**
 * Screenshots live in src/assets/shots. The data files refer to them by file
 * name only; Vite turns each into a hashed, cache-friendly URL at build time.
 */
const shots = import.meta.glob("../../assets/shots/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

/** URL for a screenshot file name, or undefined when the file does not exist. */
export const shotUrl = (name) => shots[`../../assets/shots/${name}`];
