import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../../config/site";
import { productCategories } from "../../data/categories";

/** Quiet navy panel shown when the hero photograph is absent or fails to load. */
function HeroCategoryPanel() {
  return (
    <div className="flex size-full flex-col justify-center bg-navy px-4 py-2 sm:px-6">
      <ul className="grid list-none divide-y divide-footer-line p-0">
        {productCategories.map((category) => (
          <li key={category.slug}>
            <Link
              to={`/products/${category.slug}`}
              className="flex min-h-11 items-center py-2 text-base font-medium text-surface underline-offset-4 transition-colors duration-150 hover:text-footer-muted hover:underline"
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cover photograph in a hairline frame, with a navy category panel as fallback. */
function HeroVisual() {
  const image = site.heroImage;
  const [failed, setFailed] = useState(false);
  const showImage = image !== undefined && !failed;

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-frame border border-line bg-raised lg:aspect-[16/11]">
      {showImage && image ? (
        <picture className="block size-full">
          <source
            type="image/webp"
            srcSet={`${image.src}-800.webp 800w, ${image.src}-1200.webp 1200w, ${image.src}-1600.webp 1600w`}
            sizes="(min-width:1024px) 560px, 100vw"
          />
          <img
            src={`${image.src}-1200.jpg`}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={() => setFailed(true)}
            className="size-full object-cover object-[42%_50%]"
          />
        </picture>
      ) : (
        <HeroCategoryPanel />
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-page px-gutter-sm py-12 md:py-14"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-6">
          <p className="mb-2 text-sm leading-ui text-muted">{site.descriptor}</p>
          <h1 id="hero-heading" tabIndex={-1}>
            {site.hero.headline}
          </h1>
          <p className="mt-4 max-w-[520px] text-base text-muted">{site.hero.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex min-h-11 items-center rounded-control bg-navy px-5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-navy-light"
            >
              Browse products
            </Link>
            <Link
              to="/enquiry"
              className="inline-flex min-h-11 items-center rounded-control border border-ink bg-surface px-5 text-ui font-medium text-ink transition-colors duration-150 hover:bg-cream"
            >
              Send enquiry
            </Link>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
