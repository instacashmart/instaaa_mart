// Groups a brand's models into series ("iPhone 16", "Galaxy S", "Nord") from their names alone.
const stripBrand = (name, brand) =>
  name.toLowerCase().startsWith(`${brand.toLowerCase()} `)
    ? name.slice(brand.length + 1)
    : name;

// "16" -> "16", "S24" -> "S", "12R" -> "12", "(2a)" -> "2", "Nord" -> "Nord"
const seriesToken = (word) => {
  const clean = word.replace(/[()]/g, "");
  return (
    clean.match(/^\d+/)?.[0] || clean.match(/^[a-z-]+(?=\d)/i)?.[0] || clean
  );
};

export function modelSeries(names, brand) {
  if (!names.length) {
    return [];
  }
  const words = names.map((n) => stripBrand(n, brand).split(/\s+/));
  // Words every model shares ("iPhone", "Galaxy Tab") prefix the label instead of splitting it.
  let shared = 0;
  while (
    words.every(
      (w) =>
        w.length > shared + 1 &&
        w[shared].toLowerCase() === words[0][shared].toLowerCase(),
    )
  ) {
    shared++;
  }
  const prefix = words[0].slice(0, shared).join(" ");
  return words.map((w) => {
    const label = [prefix, seriesToken(w[shared])].filter(Boolean).join(" ");
    return /series$/i.test(label) ? label : `${label} Series`;
  });
}
