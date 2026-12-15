import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { ProductImage } from "../../types";
import { PHOTO_PLATE_CLASS, PhotoMissing } from "./ProductImage";

/** The photo itself, or the plate when its file cannot be loaded. */
function LightboxPhoto({ image }: { image: ProductImage | undefined }) {
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return (
      <div className={`${PHOTO_PLATE_CLASS} w-full max-w-xl`}>
        <PhotoMissing />
      </div>
    );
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
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const iconButtonClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-surface text-surface";

/** The photo viewer: a native modal dialog with a solid backdrop. */
export function ProductLightbox({
  images,
  index,
  open,
  onIndexChange,
  onClose,
}: ProductLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = images.length;
  const image = images[index];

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

  const step = (delta: number) => onIndexChange((index + delta + count) % count);

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="m-0 h-full max-h-none w-full max-w-none border-0 bg-ink/80 p-0 text-surface"
    >
      <div className="flex h-full flex-col p-4">
        <div className="flex items-center justify-between gap-4">
          <p aria-live="polite" className="text-sm">
            Photo {index + 1} of {count}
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
              onClick={() => step(-1)}
              className={iconButtonClass}
            >
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
          )}

          {/* Keyed by photo, so a broken photo cannot hide the next one. */}
          <LightboxPhoto key={index} image={image} />

          {count > 1 && (
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className={iconButtonClass}
            >
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
