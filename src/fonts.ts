/* Fonts are imported with ?inline, so Vite embeds them as base64 data URIs
   inside the JS bundle — the site has zero external font requests. */
import lalezarArabic from "@fontsource/lalezar/files/lalezar-arabic-400-normal.woff2?inline";
import lalezarLatin from "@fontsource/lalezar/files/lalezar-latin-400-normal.woff2?inline";
import vazirAr400 from "@fontsource/vazirmatn/files/vazirmatn-arabic-400-normal.woff2?inline";
import vazirAr700 from "@fontsource/vazirmatn/files/vazirmatn-arabic-700-normal.woff2?inline";
import vazirAr900 from "@fontsource/vazirmatn/files/vazirmatn-arabic-900-normal.woff2?inline";
import vazirLa400 from "@fontsource/vazirmatn/files/vazirmatn-latin-400-normal.woff2?inline";
import vazirLa700 from "@fontsource/vazirmatn/files/vazirmatn-latin-700-normal.woff2?inline";
import vazirLa900 from "@fontsource/vazirmatn/files/vazirmatn-latin-900-normal.woff2?inline";

const ARABIC_RANGE =
  "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+2066-2069, U+FB50-FDFF, U+FE70-FEFF";
const LATIN_RANGE =
  "U+0000-024F, U+1E00-1EFF, U+2000-206F, U+20A0-20CF, U+2100-214F, U+2190-21FF, U+2200-22FF, U+FEFF, U+FFFD";

type Def = [family: string, src: string, weight: string, range: string];

const DEFS: Def[] = [
  ["Lalezar", lalezarArabic, "400", ARABIC_RANGE],
  ["Lalezar", lalezarLatin, "400", LATIN_RANGE],
  ["Vazirmatn", vazirAr400, "400", ARABIC_RANGE],
  ["Vazirmatn", vazirLa400, "400", LATIN_RANGE],
  ["Vazirmatn", vazirAr700, "700", ARABIC_RANGE],
  ["Vazirmatn", vazirLa700, "700", LATIN_RANGE],
  ["Vazirmatn", vazirAr900, "900", ARABIC_RANGE],
  ["Vazirmatn", vazirLa900, "900", LATIN_RANGE],
];

export function loadFonts(): void {
  try {
    if (typeof FontFace === "undefined" || !document.fonts) return;
    DEFS.forEach(([family, src, weight, range]) => {
      const face = new FontFace(family, `url(${src}) format("woff2")`, {
        style: "normal",
        weight,
        display: "swap",
        unicodeRange: range,
      });
      document.fonts.add(face);
    });
  } catch (err) {
    /* system fallback fonts will be used — the page still works */
    console.warn("font registration failed:", err);
  }
}
