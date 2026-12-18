import { Flame, HardHat, Wrench, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import type { Product, ProductCategorySlug } from "../../types";

/** The fixed 4:3 frame that holds a photo, or the quiet placeholder. */
export const IMAGE_FRAME_CLASS =
  "relative aspect-[4/3] w-full overflow-hidden rounded-plate border border-line bg-raised";

/** One lucide icon for each main category, shared by cards, hero and placeholder. */
export const CATEGORY_ICONS: Record<ProductCategorySlug, LucideIcon> = {
  "industrial-hardware": Wrench,
  "welding-consumables": Flame,
  "safety-accessories": HardHat,
  "machines-and-equipment": Zap,
};

/** The quiet category placeholder shown when a product has no photo. */
export function ProductPlaceholder({ product }: { product: Pick<Product, "category"> }) {
  const Icon = CATEGORY_ICONS[product.category];
  return (
    <div className="flex size-full items-center justify-center bg-tint">
      <Icon aria-hidden="true" className="size-7 text-navy" />
    </div>
  );
}

/**
 * The photo area of a catalogue card: contain-fit photo, or category placeholder.
 * `tile` fills its parent slot; the parent sets the shape and border.
 */
export function ProductImage({
  product,
  shape = "frame",
}: {
  product: Product;
  shape?: "frame" | "tile";
}) {
  const [failed, setFailed] = useState(false);
  const image = product.images[0];

  if (shape === "tile") {
    return (
      <div className="relative size-full overflow-hidden rounded-control bg-raised">
        {image && !failed ? (
          <img
            src={image.src}
            alt={image.alt}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="size-full object-contain"
          />
        ) : (
          <ProductPlaceholder product={product} />
        )}
      </div>
    );
  }

  return (
    <div className={IMAGE_FRAME_CLASS}>
      {image && !failed ? (
        // TODO(confirm): confirm the backdrop for real photos when supplied.
        <img
          src={image.src}
          alt={image.alt}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-contain"
        />
      ) : (
        <ProductPlaceholder product={product} />
      )}
    </div>
  );
}
