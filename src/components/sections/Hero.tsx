import { Link } from "react-router-dom";
import { site } from "../../config/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-muted">
          Mayank Enterprise, industrial trader and distributor, GIDC Vapi
        </p>
        <h1 id="hero-heading" tabIndex={-1} className="mt-3">
          {site.hero.headline}
        </h1>
        <p className="mt-4 text-md">{site.hero.text}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/products"
            className="inline-flex min-h-11 items-center rounded-control bg-forest px-5 font-medium text-surface"
          >
            Browse Products
          </Link>
          <Link
            to="/enquiry"
            className="inline-flex min-h-11 items-center rounded-control bg-gold px-5 font-medium text-forest-deep"
          >
            Send Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
