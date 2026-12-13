// TODO: restore the full section padding (py-section-mobile md:py-section-desktop)
// together with the catalogue grid, section filter and category filter. The band
// is compact here so an empty section does not leave a large gap.
export function Products() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="mx-auto max-w-page scroll-mt-16 px-gutter-sm py-8 md:scroll-mt-20"
    >
      <h2 id="products-heading">Products</h2>
    </section>
  );
}
