// The first nine cells are shared positions for condition, accessories and basics.
// The remaining cells follow each product’s topic order in DeviceProblemsPage.
const sheets = import.meta.glob("../assets/checks-*.webp", { eager: true, import: "default" });

export function ProductArt({ category, cell, className = "" }) {
  const source = sheets["../assets/checks-" + category + ".webp"];
  if (!source) return null;
  return (
    <span aria-hidden="true" className={"product-art " + className}
      style={{backgroundImage: "url(" + source + ")",
        backgroundPosition: (cell % 4) * 100 / 3 + "% " + Math.floor(cell / 4) * 100 / 3 + "%"}} />
  );
}
