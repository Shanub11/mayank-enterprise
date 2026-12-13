import { site } from "../../config/site";
import { sections } from "../../data/categories";
import { getCategoriesForSection } from "../../lib/catalogue";

const categoryLinkClass =
  "inline-flex items-center py-1 text-sm text-machine underline underline-offset-2";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:gap-12">
        <div>
          <h1 id="hero-heading" tabIndex={-1}>
            {site.hero.headline}
          </h1>
          <p className="mt-5 text-md">{site.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#products"
              className="inline-flex min-h-11 items-center rounded-control bg-machine px-5 font-medium text-surface"
            >
              Browse products
            </a>
            <a
              href="#/enquiry"
              className="inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-5 font-medium text-ink"
            >
              Open enquiry list
            </a>
          </div>
        </div>

        <nav aria-label="Product range">
          <ul className="space-y-5">
            {sections.map((section) => (
              <li key={section.id}>
                <p className="font-heading text-md font-semibold">{section.name}</p>
                <ul className="mt-1">
                  {getCategoriesForSection(section.id).map((category) => (
                    <li key={category.id}>
                      {/* TODO: Day 4 selects this category and scrolls to #products. */}
                      <a href="#products" className={categoryLinkClass}>
                        {category.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
