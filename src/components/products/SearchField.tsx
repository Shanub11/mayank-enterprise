import { useId } from "react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

/** The catalogue search: a visible label, the field, and a way to clear it. */
export function SearchField({ value, onChange }: SearchFieldProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        Search products
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 w-full max-w-md rounded-control border border-edge bg-surface px-3 text-base text-ink"
        />
        {value !== "" && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-2"
          >
            Clear search
          </button>
        )}
      </div>
    </div>
  );
}
