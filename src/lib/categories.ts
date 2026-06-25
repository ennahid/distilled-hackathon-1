import data from "../../categories/adverts_categories.json";

/** Two-level taxonomy: top-level category -> list of subcategories. */
export type CategoryMap = Record<string, string[]>;

export const categories = data as CategoryMap;
export const topCategories = Object.keys(categories);
