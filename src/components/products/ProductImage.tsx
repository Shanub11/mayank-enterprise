import { useState } from "react";
import type { Product } from "../../types";

/** The 4:3 plate that holds a photo, or the plain fallback when there is none. */
export const PHOTO_PLATE_CLASS = "relative aspect-[4/3] overflow-hidden rounded-plate bg-plate";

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
 * The photo plate of a catalogue card. A product without a photo, or with a
 * photo that fails to load, shows the plain plate instead.
 */
export function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  const image = product.images[0];

  return (
    <div className={PHOTO_PLATE_CLASS}>
      {image && !failed ? (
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
      ) : (
        <PhotoMissing />
      )}
    </div>
  );
}
