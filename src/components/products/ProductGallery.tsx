import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Product, ProductImage } from "../../types";
import { PHOTO_PLATE_CLASS, PhotoMissing } from "./ProductImage";
import { ProductLightbox } from "./ProductLightbox";

const controlClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-edge bg-surface text-ink";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type ArrowKeys = (event: KeyboardEvent<HTMLButtonElement>) => void;

interface SlideProps {
  image: ProductImage;
  index: number;
  count: number;
  eager: boolean;
  onOpen: () => void;
  onKeyDown: ArrowKeys;
}

/** One photo of the strip. The whole photo is the button that opens the viewer. */
function Slide({ image, index, count, eager, onOpen, onKeyDown }: SlideProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      onKeyDown={onKeyDown}
      aria-label={`Show photo ${index + 1} of ${count}`}
      className="block w-full shrink-0 snap-center"
    >
      <div className={PHOTO_PLATE_CLASS}>
        {failed ? (
          <PhotoMissing />
        ) : (
          // TODO(confirm): contain or cover, once the owner supplies real photos.
          <img
            src={image.src}
            alt={image.alt}
            width={800}
            height={600}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFailed(true)}
            className="size-full object-cover"
          />
        )}
      </div>
    </button>
  );
}

interface ThumbnailProps {
  image: ProductImage;
  index: number;
  count: number;
  active: boolean;
  onSelect: () => void;
  onKeyDown: ArrowKeys;
}

function Thumbnail({ image, index, count, active, onSelect, onKeyDown }: ThumbnailProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      onKeyDown={onKeyDown}
      aria-label={`Show photo ${index + 1} of ${count}`}
      aria-current={active ? "true" : undefined}
      className={`h-16 w-20 shrink-0 overflow-hidden rounded-plate border-2 ${
        active ? "border-machine" : "border-weld"
      }`}
    >
      {failed ? (
        <span aria-hidden="true" className="block size-full bg-plate" />
      ) : (
        <img
          src={image.src}
          alt=""
          width={80}
          height={60}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}
    </button>
  );
}

/** Photos of one product: a swipe strip, thumbnails, arrows and the viewer. */
export function ProductGallery({ product }: { product: Product }) {
  const images = product.images;
  const count = images.length;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const showPhoto = (index: number) => {
    setActive(index);
    const strip = stripRef.current;
    if (!strip) return;
    strip.scrollTo({
      left: index * strip.clientWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handleScroll = () => {
    const strip = stripRef.current;
    if (!strip || strip.clientWidth === 0) return;
    const index = Math.round(strip.scrollLeft / strip.clientWidth);
    const clamped = Math.min(count - 1, Math.max(0, index));
    if (clamped !== active) setActive(clamped);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (count < 2) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    showPhoto((active + (event.key === "ArrowRight" ? 1 : -1) + count) % count);
  };

  const openLightbox = (index: number) => {
    const trigger = document.activeElement;
    triggerRef.current = trigger instanceof HTMLElement ? trigger : null;
    setActive(index);
    setOpen(true);
  };

  const closeLightbox = () => {
    setOpen(false);
    triggerRef.current?.focus();
    triggerRef.current = null;
  };

  if (count === 0) {
    return (
      <div className={PHOTO_PLATE_CLASS}>
        <PhotoMissing />
      </div>
    );
  }

  return (
    <div>
      <div
        ref={stripRef}
        onScroll={handleScroll}
        className={`flex overflow-x-auto rounded-plate ${count > 1 ? "snap-x snap-mandatory" : ""}`}
      >
        {images.map((image, index) => (
          <Slide
            key={`${image.src}-${index}`}
            image={image}
            index={index}
            count={count}
            eager={index === 0}
            onOpen={() => openLightbox(index)}
            onKeyDown={handleKeyDown}
          />
        ))}
      </div>

      {count > 1 && (
        <>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => showPhoto((active - 1 + count) % count)}
              disabled={active === 0}
              className={controlClass}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => showPhoto((active + 1) % count)}
              disabled={active === count - 1}
              className={controlClass}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="mt-2 flex gap-2 overflow-x-auto">
            {images.map((image, index) => (
              <Thumbnail
                key={`${image.src}-${index}`}
                image={image}
                index={index}
                count={count}
                active={index === active}
                onSelect={() => showPhoto(index)}
                onKeyDown={handleKeyDown}
              />
            ))}
          </div>
        </>
      )}

      <ProductLightbox
        images={images}
        index={active}
        open={open}
        onIndexChange={showPhoto}
        onClose={closeLightbox}
      />
    </div>
  );
}
