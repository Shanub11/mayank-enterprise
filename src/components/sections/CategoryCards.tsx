import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { productCategories } from "../../data/categories";
import type { ProductCategory } from "../../types";
import { CATEGORY_ICONS } from "../products/ProductImage";
import { Section } from "../ui/Section";
import { SectionHeader } from "./SectionHeader";

/** 16:10 photo; a missing or failed photo falls back to a flat steel surface with the category icon. */
function CategoryCardMedia({ category }: { category: ProductCategory }) {
  const [failed, setFailed] = useState(false);
  const Icon = CATEGORY_ICONS[category.slug];
  const image = category.image;

  return (
    <div className="aspect-[16/10] w-full overflow-hidden bg-ink">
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
          <Icon aria-hidden="true" className="size-8 text-on-ink" />
        </div>
      )}
    </div>
  );
}

/** Four category cards: 1 column on mobile, 2 from sm, 4 from lg. One stretched link per card. */
export function CategoryCards() {
  return (
    <Section
      id="categories"
      labelledBy="categories-heading"
      background="paper-warm"
      className="border-b border-line"
    >
      <SectionHeader
        headingId="categories-heading"
        eyebrow="Product catalogue"
        title="Categories"
        description="Browse the four main product categories."
        link={{ label: "View all products", to: "/products" }}
        className="mb-8"
      />
      <ul className="grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {productCategories.map((category) => (
          <li key={category.slug} className="flex">
            <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-sm transition-colors duration-150 hover:border-accent/40">
              <CategoryCardMedia category={category} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="break-words font-body text-title font-semibold text-ink">
                  <Link
                    to={`/products/${category.slug}`}
                    className="transition-colors duration-150 after:absolute after:inset-0 group-hover:text-accent"
                  >
                    {category.name}
                  </Link>
                </h3>
                <p className="mt-2 mb-4 text-sm text-muted">{category.description}</p>
                <div
                  aria-hidden="true"
                  className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-ink"
                >
                  Explore
                  <ArrowRight className="size-4" />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
