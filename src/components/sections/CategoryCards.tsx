import { useState } from "react";
import { Link } from "react-router-dom";
import { productCategories } from "../../data/categories";
import type { ProductCategory } from "../../types";
import { Section } from "../ui/Section";
import { SectionHeader } from "./SectionHeader";

/** 4:3 photo (104px square on the mobile row); a missing or failed photo falls back to a paper block with the name. */
function CategoryCardMedia({ category }: { category: ProductCategory }) {
  const [failed, setFailed] = useState(false);
  const image = category.image;

  return (
    <div className="size-[6.5rem] shrink-0 overflow-hidden rounded-md bg-paper md:aspect-[4/3] md:h-auto md:w-full">
      {image && !failed ? (
        <img
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="photo-grade size-full rounded-md bg-paper object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center bg-paper p-2">
          <span className="break-words text-sm font-semibold leading-5 text-ink">
            {category.name}
          </span>
        </div>
      )}
    </div>
  );
}

/** Four category tiles: single-column rows under md, 2 columns to lg, 4 columns from lg. */
export function CategoryCards() {
  return (
    <Section id="categories" labelledBy="categories-heading" background="paper">
      <SectionHeader headingId="categories-heading" title="Categories" />
      <ul className="grid list-none grid-cols-1 gap-2 p-0 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {productCategories.map((category) => (
          <li key={category.slug} className="flex">
            <Link
              to={`/products/${category.slug}`}
              className="group flex h-full w-full gap-3 rounded-md border border-line bg-surface p-3 md:flex-col"
            >
              <CategoryCardMedia category={category} />
              <div className="min-w-0 flex-1">
                <h3 className="break-words font-body text-[17px] font-semibold leading-6 text-ink group-hover:underline group-hover:decoration-2 md:text-title">
                  {category.name}
                </h3>
                <p className="mt-1 text-spec text-muted">{category.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
