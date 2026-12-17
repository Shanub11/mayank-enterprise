import { categories, productCategories } from "../data/categories";
import type { Category, Product, ProductCategory, ProductCategorySlug } from "../types";

/** A main category by its slug, or undefined when the slug is unknown. */
export function getProductCategory(slug: string): ProductCategory | undefined {
  return productCategories.find((category) => category.slug === slug);
}

/** A catalogue category (subcategory) by its id, or undefined when the id is unknown. */
export function getCategory(categoryId: string): Category | undefined {
  return categories.find((category) => category.id === categoryId);
}

/** A product by its id, or undefined when the id is unknown. */
export function getProduct(products: readonly Product[], productId: string): Product | undefined {
  return products.find((product) => product.id === productId);
}

/** A product by its slug, or undefined when the slug is unknown. */
export function getProductBySlug(
  products: readonly Product[],
  productSlug: string,
): Product | undefined {
  return products.find((product) => product.slug === productSlug);
}

/** The catalogue categories of one main category, in display order. */
export function getSubcategories(categorySlug: string): Category[] {
  return categories
    .filter((category) => category.category === categorySlug)
    .sort((a, b) => a.order - b.order);
}

/** The products of one main category. */
export function getProductsByCategory(
  products: readonly Product[],
  categorySlug: ProductCategorySlug,
): Product[] {
  return products.filter((product) => product.category === categorySlug);
}

/** The featured products. */
export function getFeaturedProducts(products: readonly Product[]): Product[] {
  return products.filter((product) => product.featured === true);
}

/**
 * Development-time catalogue check. Throws a clear error on an invalid main
 * category, a duplicate product id or slug, or a subcategory mismatch.
 */
export function validateCatalogue(products: readonly Product[]): void {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const product of products) {
    if (seenIds.has(product.id)) {
      throw new Error(`Duplicate product id "${product.id}"`);
    }
    if (seenSlugs.has(product.slug)) {
      throw new Error(`Duplicate product slug "${product.slug}"`);
    }
    seenIds.add(product.id);
    seenSlugs.add(product.slug);

    if (!getProductCategory(product.category)) {
      throw new Error(
        `Product "${product.id}" has an invalid main category "${product.category}"`,
      );
    }
    const category = getCategory(product.categoryId);
    if (!category) {
      throw new Error(
        `Product "${product.id}" has an unknown catalogue category "${product.categoryId}"`,
      );
    }
    if (category.category !== product.category) {
      throw new Error(
        `Product "${product.id}" category "${product.category}" does not match its catalogue category`,
      );
    }
    if (category.name !== product.subcategory) {
      throw new Error(
        `Product "${product.id}" subcategory "${product.subcategory}" does not match its catalogue category`,
      );
    }
  }
}
