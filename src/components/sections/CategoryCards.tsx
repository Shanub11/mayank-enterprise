import { useState } from "react";
import { Link } from "react-router-dom";
import { productCategories } from "../../data/categories";
import { products } from "../../data/products";
import { getProductsByCategory } from "../../lib/catalogue";
import type { ProductCategory } from "../../types";
import { CATEGORY_ICONS } from "../products/ProductImage";
import { SectionHeader } from "./SectionHeader";

function CategoryTileMedia({ category }: { category: ProductCategory }) {
  const [failed, setFailed] = useState(false);
  const Icon = CATEGORY_ICONS[category.slug];
  const image = category.image;

  return (
    <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-tint">
      {image && !failed ? (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <Icon aria-hidden="true" className="size-7 text-navy" />
        </div>
      )}
    </div>
  );
}

/** Four category cells in a hairline grid: 2x2 on mobile, 4 columns from lg. */
export function CategoryCards() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-auto max-w-page scroll-mt-20 px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <SectionHeader headingId="categories-heading" title="Categories" />
      <ul className="grid list-none grid-cols-2 gap-px overflow-hidden rounded-plate border border-line bg-line p-0 lg:grid-cols-4">
        {productCategories.map((category) => {
          const count = getProductsByCategory(products, category.slug).length;
          return (
            <li key={category.slug} className="flex bg-cream">
              <Link
                to={`/products/${category.slug}`}
                className="group flex h-full w-full flex-col bg-cream transition-colors duration-150 hover:bg-surface"
              >
                <CategoryTileMedia category={category} />
                <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                  <h3 className="break-words font-heading text-lg font-semibold leading-heading text-ink underline-offset-2 group-hover:underline">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 hidden text-sm text-muted sm:line-clamp-1">
                    {category.description}
                  </p>
                  <span className="mt-auto pt-3 text-sm font-medium text-navy">
                    {count === 1 ? "1 product" : `${count} products`}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
