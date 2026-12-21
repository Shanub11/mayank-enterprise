import { Link } from "react-router-dom";
import { site } from "../../config/site";
import { buttonClass } from "../ui/Button";
import { Section } from "../ui/Section";

// TODO(confirm): owner confirms the hero photo is his own or licensed for commercial use.
const HERO_PHOTO_SRC = "/images/hero-1920.webp";
const HERO_PHOTO_SRCSET = "/images/hero-960.webp 960w, /images/hero-1920.webp 1920w";

/** Home hero: full-bleed photo behind a navy scrim, headline, copy and two actions. */
export function Hero() {
  return (
    <Section
      labelledBy="hero-heading"
      background="ink"
      borderTop={false}
      padding="none"
      container={false}
      className="home-hero"
    >
      <img
        src={HERO_PHOTO_SRC}
        srcSet={HERO_PHOTO_SRCSET}
        sizes="100vw"
        width={1920}
        height={1080}
        alt=""
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="home-hero-photo"
      />
      <div aria-hidden="true" className="home-hero-scrim" />
      <div className="home-hero-content">
        <div className="home-hero-copy">
          <h1 id="hero-heading" tabIndex={-1} className="home-hero-title">
            {site.hero.headline}
          </h1>
          <p className="home-hero-text">{site.hero.text}</p>
          <div className="home-hero-actions">
            <Link to="/products" className={buttonClass("accent", { hero: true })}>
              Browse products
            </Link>
            <Link to="/enquiry" className={buttonClass("onDark", { hero: true })}>
              Send enquiry
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
