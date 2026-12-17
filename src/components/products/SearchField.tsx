import { Search, X } from "lucide-react";
import { useId } from "react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

/** Catalogue search: screen-reader label, search icon inside, and a clear control. */
export function SearchField({ value, onChange }: SearchFieldProps) {
  const id = useId();

  return (
    <div className="w-full md:max-w-[360px]">
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
          <Search aria-hidden="true" className="size-4 text-muted" />
        </span>
        <input
          id={id}
          type="search"
          value={value}
          placeholder="Search products"
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-full rounded-control border border-edge bg-surface pr-11 pl-9 text-ui text-ink transition-colors duration-150 placeholder:text-muted hover:border-ink md:h-10 md:pr-10"
        />
        {value !== "" && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted transition-colors duration-150 hover:text-ink md:w-10"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}
