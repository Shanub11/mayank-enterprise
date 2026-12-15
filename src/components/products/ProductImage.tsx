import { Flame, HardHat, Wrench, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import type { Product, ProductCategorySlug } from "../../types";

/** The fixed 4:3 frame that holds a photo, or the quiet placeholder. */
export const IMAGE_FRAME_CLASS =
  "relative aspect-[4/3] w-full overflow-hidden rounded-plate bg-cream";

const CATEGORY_ICONS: Record<ProductCategorySlug, LucideIcon> = {
  "industrial-hardware": Wrench,
  "welding-consumables": Flame,
  "safety-accessories": HardHat,
  "power-tools": Zap,
};

/** The quiet category placeholder shown when a product has no photo. */
export function ProductPlaceholder({
  product,
}: {
  product: Pick<Product, "category" | "subcategory">;
}) {
  const Icon = CATEGORY_ICONS[product.category];
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 bg-tint px-4">
      <Icon aria-hidden="true" className="size-10 text-forest" />
      <span className="text-sm font-medium text-forest">{product.subcategory}</span>
    </div>
  );
}

/** The photo area of a catalogue card: contain-fit photo, or category placeholder. */
export function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  const image = product.images[0];

  return (
    <div className={IMAGE_FRAME_CLASS}>
      {image && !failed ? (
        // TODO(confirm): confirm the off-white backdrop for real photos when supplied.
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
