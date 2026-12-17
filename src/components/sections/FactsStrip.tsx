import { site } from "../../config/site";
import { productCategories } from "../../data/categories";
import { products } from "../../data/products";

/** Thin facts strip under the hero; counts come from the catalogue data. */
export function FactsStrip() {
  const facts = [
    { value: String(products.length), label: "products" },
    { value: String(productCategories.length), label: "categories" },
    { value: String(site.industriesServed.length), label: "industries" },
    { value: "GIDC, Vapi", label: "location" },
  ];

  return (
    <section aria-label="Catalogue overview" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-page px-gutter-sm">
        <ul className="grid list-none grid-cols-2 gap-px bg-line p-0 lg:grid-cols-4">
          {facts.map((fact) => (
            <li
              key={fact.label}
              className="flex flex-col gap-0.5 bg-surface px-3 py-3.5 max-lg:odd:pl-0 sm:px-4 lg:first:pl-0"
            >
              <span className="text-stat font-semibold leading-tight text-ink">{fact.value}</span>
              <span className="text-sm leading-tight text-muted">{fact.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
