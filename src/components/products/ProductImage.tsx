import { useState } from "react";
import type { Product } from "../../types";

/** The 4:3 plate that holds a photo, or the plain fallback when there is none. */
export const PHOTO_PLATE_CLASS = "relative aspect-[4/3] overflow-hidden rounded-plate bg-plate";

/** A card whose product has no photos at all: a slim band instead of a tall empty box. */
const EMPTY_CARD_PLATE_CLASS = "relative aspect-[16/6] overflow-hidden rounded-plate bg-plate";

/**
 * The quiet text on a plate. The heading nearby already names the product, so
 * a screen reader skips this.
 */
export function PhotoMissing() {
  return (
    <p aria-hidden="true" className="absolute bottom-2 left-3 text-sm text-muted">
      Photo not yet available
    </p>
  );
}

/**
 * The photo plate of a catalogue card. A product with no photos shows a slim
 * band; a photo that fails to load keeps the 4:3 box and the plain plate.
 */
export function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  const image = product.images[0];

  if (!image) {
    return (
      <div className={EMPTY_CARD_PLATE_CLASS}>
        <PhotoMissing />
      </div>
    );
  }

  return (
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
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}
    </div>
  );
}
