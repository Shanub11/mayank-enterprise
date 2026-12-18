export type ProductCategorySlug =
  | "industrial-hardware"
  | "welding-consumables"
  | "safety-accessories"
  | "machines-and-equipment";

export interface CategoryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** One of the four main categories shown on the homepage and category routes. */
export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  description: string;
  order: number;
  image?: CategoryImage;
}

/** One of the original catalogue categories, used as a subcategory. */
export interface Category {
  id: string;
  name: string;
  category: ProductCategorySlug;
  order: number;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** The original catalogue category id. */
  categoryId: string;
  category: ProductCategorySlug;
  subcategory: string;
  shortDescription: string;
  description?: string;
  images: ProductImage[];
  specifications?: Specification[];
  variants?: ProductVariant[];
  quantityEnabled?: boolean;
  featured?: boolean;
}

/** A row in the enquiry list. The only thing saved in localStorage. */
export interface EnquiryItem {
  productId: string;
  quantity?: number;
  variantId?: string;
}

/** A stored row joined with its catalogue data, ready to print in a message. */
export interface EnquiryLineItem {
  product: Product;
  categoryName: string;
  variantName?: string;
  quantity?: number;
}
