import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../../config/site";
import { buttonClass } from "../ui/Button";
import { Section } from "../ui/Section";

/**
 * Home hero: text-led, with an optional photo on the right from lg up.
 * The photo has a cut diagonal left edge from lg up; on small screens it sits
 * under the text with a slanted top edge. If the photo fails to load, the
 * hero falls back to the text-only layout.
 */
export function Hero() {
  const [failed, setFailed] = useState(false);
  const image = failed ? undefined : site.heroImage;
  // Crop focus comes from config, so it is applied as a style property.
  const photoStyle = image ? { objectPosition: image.objectPosition } : undefined;

  return (
    <Section
      labelledBy="hero-heading"
      background="paper"
      borderTop={false}
      container={false}
      padding="none"
      className={
        image ? "relative isolate overflow-hidden lg:min-h-[32.5rem] lg:max-h-[40rem]" : undefined
      }
    >
      <div
        className={`mx-auto w-full max-w-page px-gutter-sm py-section-mobile md:py-section-desktop ${
          image ? "lg:py-12" : ""
        }`}
      >
        <div className={image ? "min-w-0 lg:w-[54%]" : "min-w-0 max-w-4xl"}>
          <h1
            id="hero-heading"
            tabIndex={-1}
            className="font-heading text-display text-balance"
          >
            {site.hero.headline}
          </h1>
          <p className="mt-4 max-w-[29rem] text-lede text-muted">{site.hero.text}</p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center">
            <Link
              to="/products"
              className={`${buttonClass("primary")} w-full whitespace-nowrap sm:w-auto`}
            >
              Browse products
            </Link>
            <Link
              to="/enquiry"
              className={`${buttonClass("secondary")} w-full whitespace-nowrap sm:w-auto`}
            >
              Send enquiry
            </Link>
          </div>
        </div>
      </div>

      {image && (
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[calc(46%_+_2rem)]">
          <picture className="block lg:size-full">
            <source
              type="image/webp"
              srcSet={`${image.src}-800.webp 800w, ${image.src}-1200.webp 1200w, ${image.src}-1600.webp 1600w`}
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
            <img
              src={`${image.src}-1200.jpg`}
              alt={image.alt}
              width={image.width}
              height={image.height}
              fetchPriority="high"
              decoding="async"
              onError={() => setFailed(true)}
              className="hero-photo-cut photo-grade block aspect-[4/3] max-h-[16.25rem] w-full object-cover lg:aspect-auto lg:max-h-none lg:size-full"
              style={photoStyle}
            />
          </picture>
        </div>
      )}
    </Section>
  );
}
