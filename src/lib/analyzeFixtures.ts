export type AnalyzeResult = {
  category: string;
  subcategory: string;
  title: string;
  description: string;
};

/**
 * Known-image fixtures for the AI image-analysis mock.
 *
 * Each entry is keyed by the normalised photo filename (lowercased, extension
 * stripped, non-alphanumerics collapsed to a single dash — see
 * {@link normalizeFixtureKey}). Uploading e.g. `brown-work-boot.jpg` returns
 * the matching entry; anything we don't recognise falls back to
 * {@link fallbackResult}.
 *
 * To add a new known image, drop another entry here keyed by its filename.
 */
export const analyzeFixtures: Record<string, AnalyzeResult> = {
  "brown-work-boot": {
    category: "Clothes, Shoes & Accessories",
    subcategory: "Shoes",
    title: "Brown Leather Safety Work Boots – Protective Toe",
    description:
      "Sturdy brown leather work boots with a protective toe cap and a padded ankle collar for all-day comfort. Hard-wearing, grippy outsole — ideal for site work, the warehouse or outdoor jobs. Only worn a handful of times so plenty of life left, and in great condition throughout. From a smoke-free home. See photos for size.",
  },
  rolex: {
    category: "Jewellery & Watches",
    subcategory: "Mens Watches",
    title: "Rolex Cosmograph Daytona – 18ct Yellow Gold, Green Dial",
    description:
      "Stunning Rolex Cosmograph Daytona in 18ct yellow gold with the sought-after green dial and gold Oyster bracelet. Self-winding chronograph with tachymetric bezel, in immaculate condition with only light wear. A true collector's piece. Genuine buyers only — viewing welcome.",
  },
  "black-sofa": {
    category: "Home & Garden",
    subcategory: "Furniture",
    title: "Black Leather 3-Seater Sofa with Solid Wood Legs",
    description:
      "Stylish black leather 3-seater sofa with button-tufted back cushions and a deep, comfortable seat. Sits on solid wooden legs for a clean, mid-century look that suits any living room. In excellent condition with no rips or marks. From a smoke-free, pet-free home. Collection only.",
  },
};

/** Returned when the uploaded photo isn't one of our known fixtures. */
export const fallbackResult: AnalyzeResult = {
  category: "Home & Garden",
  subcategory: "Furniture",
  title: "3-Seater Fabric Sofa",
  description:
    "Comfortable 3-seater fabric sofa in excellent condition. Neutral grey colour that suits any living room. From a smoke-free home with only minimal signs of wear. Collection only.",
};

/**
 * Turn a filename into a lookup key: lowercase, drop the extension, and
 * collapse any run of non-alphanumeric characters into a single dash.
 * e.g. `Brown_Work Boot.JPG` -> `brown-work-boot`.
 */
export function normalizeFixtureKey(filename: string): string {
  return filename
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Look up a fixture by filename, falling back to {@link fallbackResult}. */
export function lookupFixture(filename: string | null | undefined): AnalyzeResult {
  if (!filename) return fallbackResult;
  return analyzeFixtures[normalizeFixtureKey(filename)] ?? fallbackResult;
}
