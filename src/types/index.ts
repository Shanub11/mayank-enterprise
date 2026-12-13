export interface Section {
  id: string;
  name: string;
  order: number;
}

export interface Category {
  id: string;
  name: string;
  sectionId: string;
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
  categoryId: string;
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
