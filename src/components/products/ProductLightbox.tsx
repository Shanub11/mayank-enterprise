import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { indexForKey, stepIndex } from "../../lib/gallery";
import type { ProductImage } from "../../types";
import { IMAGE_FRAME_CLASS } from "./ProductImage";

/** The photo itself, or the placeholder when its file cannot be loaded. */
function LightboxPhoto({
  image,
  placeholder,
}: {
  image: ProductImage | undefined;
  placeholder: ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return <div className={`${IMAGE_FRAME_CLASS} max-w-xl`}>{placeholder}</div>;
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      width={800}
      height={600}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="max-h-full max-w-full object-contain"
    />
  );
}

interface ProductLightboxProps {
  images: readonly ProductImage[];
  index: number;
  open: boolean;
  placeholder: ReactNode;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const iconButtonClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-edge bg-surface text-ink transition-colors duration-150 hover:border-ink";

/** The photo viewer: a native modal dialog with a solid backdrop. */
export function ProductLightbox({
  images,
  index,
  open,
  placeholder,
  onIndexChange,
  onClose,
}: ProductLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = images.length;
  const image = images[index];
  const previousIndex = stepIndex(index, -1, count);
  const nextIndex = stepIndex(index, 1, count);
  const atStart = previousIndex === index;
  const atEnd = nextIndex === index;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    const next = indexForKey(index, event.key, count);
    if (next === null) return;
    event.preventDefault();
    if (next !== index) onIndexChange(next);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="m-0 h-full max-h-none w-full max-w-none border-0 bg-cream p-0 text-ink"
    >
      <div className="flex h-full flex-col p-4">
        <div className="flex items-center justify-between gap-4">
          <p aria-live="polite" className="text-sm">
            {count > 0 ? `Photo ${index + 1} of ${count}` : "Product photo"}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className={iconButtonClass}
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center gap-3 py-4">
          {count > 1 && (
            <button
              type="button"
              aria-label="Previous photo"
              aria-disabled={atStart}
              onClick={() => {
                if (!atStart) onIndexChange(previousIndex);
              }}
              className={`${iconButtonClass} ${atStart ? "opacity-50" : ""}`}
            >
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
          )}

          {/* Keyed by photo, so a broken photo cannot hide the next one. */}
          <LightboxPhoto key={index} image={image} placeholder={placeholder} />

          {count > 1 && (
            <button
              type="button"
              aria-label="Next photo"
              aria-disabled={atEnd}
              onClick={() => {
                if (!atEnd) onIndexChange(nextIndex);
              }}
              className={`${iconButtonClass} ${atEnd ? "opacity-50" : ""}`}
            >
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
