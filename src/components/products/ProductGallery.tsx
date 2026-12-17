import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import type { KeyboardEvent, Ref } from "react";
import { clampIndex, indexForKey, stepIndex } from "../../lib/gallery";
import type { Product, ProductImage } from "../../types";
import { IMAGE_FRAME_CLASS, ProductPlaceholder } from "./ProductImage";
import { ProductLightbox } from "./ProductLightbox";

const controlClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-edge bg-surface text-ink";

/** A smooth scroll passes the photos in between; its scroll events are ignored this long. */
const SCROLL_SETTLE_MS = 600;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The current time, read only from event handlers. */
function currentTime(): number {
  return Date.now();
}

type PhotoKeyHandler = (event: KeyboardEvent<HTMLButtonElement>) => void;

interface SlideProps {
  product: Product;
  image: ProductImage | undefined;
  eager: boolean;
  tabbable: boolean;
  buttonRef: Ref<HTMLButtonElement>;
  onOpen: () => void;
  onKeyDown: PhotoKeyHandler;
}

/** One photo of the strip. The whole photo is the button that opens the viewer. */
function Slide({ product, image, eager, tabbable, buttonRef, onOpen, onKeyDown }: SlideProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      ref={buttonRef}
      type="button"
      tabIndex={tabbable ? 0 : -1}
      onClick={onOpen}
      onKeyDown={onKeyDown}
      className="block w-full shrink-0 snap-center"
    >
      <span className="sr-only">View larger: </span>
      <div className={IMAGE_FRAME_CLASS}>
        {image && !failed ? (
          // TODO(confirm): confirm contain-fit for real photos when supplied.
          <img
            src={image.src}
            alt={image.alt}
            width={800}
            height={600}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFailed(true)}
            className="size-full object-contain"
          />
        ) : (
          <ProductPlaceholder product={product} />
        )}
      </div>
    </button>
  );
}

interface ThumbnailProps {
  product: Product;
  image: ProductImage | undefined;
  index: number;
  count: number;
  active: boolean;
  buttonRef: Ref<HTMLButtonElement>;
  onSelect: () => void;
  onKeyDown: PhotoKeyHandler;
}

function Thumbnail({
  product,
  image,
  index,
  count,
  active,
  buttonRef,
  onSelect,
  onKeyDown,
}: ThumbnailProps) {
  const [failed, setFailed] = useState(false);
  const showPhoto = image && !failed;
  const label = showPhoto ? `Show photo ${index + 1} of ${count}` : `Show photo ${index + 1}`;

  return (
    <button
      ref={buttonRef}
      type="button"
      tabIndex={active ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      aria-label={label}
      aria-current={active ? "true" : undefined}
      className={`size-16 shrink-0 overflow-hidden rounded-plate border-2 ${
        active ? "border-navy" : "border-line"
      }`}
    >
      {showPhoto && image ? (
        <img
          src={image.src}
          alt=""
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-contain bg-raised"
        />
      ) : (
        <span className="flex size-full items-center justify-center bg-tint text-xs font-medium text-navy">
          {product.subcategory}
        </span>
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
  const slideRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const ignoreScrollUntil = useRef(0);

  const showPhoto = (index: number) => {
    setActive(index);
    const strip = stripRef.current;
    if (!strip) return;
    // The strip scrolls past the photos in between; those scroll events must not
    // move the active photo, or the thumbnails flicker on the way.
    ignoreScrollUntil.current = currentTime() + SCROLL_SETTLE_MS;
    strip.scrollTo({
      left: index * strip.clientWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handleScroll = () => {
    const strip = stripRef.current;
    if (!strip || strip.clientWidth === 0) return;
    if (currentTime() < ignoreScrollUntil.current) return;
    const index = clampIndex(Math.round(strip.scrollLeft / strip.clientWidth), count);
    if (index !== active) setActive(index);
  };

  /** Arrow, Home and End keys move the photo; the focus follows it. */
  const nextPhoto = (index: number, event: KeyboardEvent<HTMLButtonElement>): number | null => {
    const next = indexForKey(index, event.key, count);
    if (next === null) return null;
    // Also at the ends, so an arrow key never scrolls the page sideways.
    event.preventDefault();
    return next === index ? null : next;
  };

  const handleSlideKey = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = nextPhoto(index, event);
    if (next === null) return;
    showPhoto(next);
    slideRefs.current[next]?.focus();
  };

  const handleThumbKey = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = nextPhoto(index, event);
    if (next === null) return;
    showPhoto(next);
    thumbRefs.current[next]?.focus();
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
      <div className={IMAGE_FRAME_CLASS}>
        <ProductPlaceholder product={product} />
      </div>
    );
  }

  const previousIndex = stepIndex(active, -1, count);
  const nextIndex = stepIndex(active, 1, count);
  const atStart = previousIndex === active;
  const atEnd = nextIndex === active;

  return (
    <div>
      <div role="group" aria-label="Product photos">
        <div
          ref={stripRef}
          onScroll={handleScroll}
          className={`flex overflow-x-auto rounded-plate [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${count > 1 ? "snap-x snap-mandatory" : ""}`}
        >
          {images.map((image, index) => (
            <Slide
              key={`${image.src}-${index}`}
              product={product}
              image={image}
              eager={index === 0}
              tabbable={index === active}
              buttonRef={(node) => {
                slideRefs.current[index] = node;
              }}
              onOpen={() => openLightbox(index)}
              onKeyDown={handleSlideKey(index)}
            />
          ))}
        </div>

        {count > 1 && (
          <>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous photo"
                aria-disabled={atStart}
                onClick={() => {
                  if (!atStart) showPhoto(previousIndex);
                }}
                className={`${controlClass} ${atStart ? "opacity-50" : ""}`}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                aria-disabled={atEnd}
                onClick={() => {
                  if (!atEnd) showPhoto(nextIndex);
                }}
                className={`${controlClass} ${atEnd ? "opacity-50" : ""}`}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div className="mt-2 flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <Thumbnail
                  key={`${image.src}-${index}`}
                  product={product}
                  image={image}
                  index={index}
                  count={count}
                  active={index === active}
                  buttonRef={(node) => {
                    thumbRefs.current[index] = node;
                  }}
                  onSelect={() => showPhoto(index)}
                  onKeyDown={handleThumbKey(index)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <ProductLightbox
        images={images}
        index={active}
        open={open}
        placeholder={<ProductPlaceholder product={product} />}
        onIndexChange={showPhoto}
        onClose={closeLightbox}
      />
    </div>
  );
}
