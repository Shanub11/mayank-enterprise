import { Link } from "react-router-dom";
import { site } from "../../config/site";
import { buttonClass } from "../ui/Button";

/** Home hero: text-led, with an optional full-height photo on the right from lg up. */
export function Hero() {
  const image = site.heroImage;

  return (
    <section
      aria-labelledby="hero-heading"
      className={image ? "relative isolate overflow-hidden" : undefined}
    >
      <div className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop">
        <div className={image ? "grid lg:grid-cols-12 lg:items-center" : undefined}>
          <div className={image ? "min-w-0 lg:col-span-6" : "min-w-0 max-w-4xl"}>
            <p className="mb-2 text-sm leading-ui text-muted">{site.descriptor}</p>
            <h1 id="hero-heading" tabIndex={-1} className="text-balance">
              {site.hero.headline}
            </h1>
            <p className="mt-4 max-w-[52ch] text-base text-muted">{site.hero.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/products" className={buttonClass("primary")}>
                Browse products
              </Link>
              <Link to="/enquiry" className={buttonClass("secondary")}>
                Send enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>

      {image && (
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[46%]">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
            decoding="async"
            className="aspect-[3/2] w-full object-cover lg:aspect-auto lg:size-full"
          />
        </div>
      )}
    </section>
  );
}
