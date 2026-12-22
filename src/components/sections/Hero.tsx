import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../../config/site";
import { buttonClass } from "../ui/Button";
import { Section } from "../ui/Section";

// TODO(confirm): licences for all three hero photos.
const SLIDES = [
  {
    src: "/images/hero-1920.webp",
    srcSet: "/images/hero-960.webp 960w, /images/hero-1920.webp 1920w",
    width: 1920,
    height: 1080,
    focus: "",
  },
  { src: "/images/hero-2.jpg", width: 740, height: 493, focus: "home-hero-photo-2" },
  { src: "/images/hero-3.jpg", width: 612, height: 408, focus: "home-hero-photo-3" },
];
const SLIDE_MS = 6000;

/** Home hero: full-bleed photo behind a navy scrim, headline, copy and two actions. */
export function Hero() {
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(1);

  // Slides are mounted one ahead, so each is downloaded before it is shown.
  const mountUpTo = (count: number) =>
    setMounted((current) => Math.max(current, Math.min(count, SLIDES.length)));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((active + 1) % SLIDES.length),
      SLIDE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active]);

  return (
    <Section
      labelledBy="hero-heading"
      background="ink"
      borderTop={false}
      padding="none"
      container={false}
      className="home-hero"
    >
      {SLIDES.slice(0, mounted).map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          srcSet={slide.srcSet}
          sizes="100vw"
          width={slide.width}
          height={slide.height}
          alt=""
          fetchPriority={index === 0 ? "high" : "low"}
          loading="eager"
          decoding="async"
          onLoad={() => mountUpTo(index + 2)}
          className={`home-hero-photo ${slide.focus} ${index === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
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
