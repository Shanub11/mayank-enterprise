import { business } from "./config/business";

/**
 * Smoke page only: shows the fonts and theme tokens so they can be checked.
 * The real page is built in a later task.
 */
function App() {
  return (
    <div className="min-h-dvh bg-galvanised text-ink">
      <header className="surface-machine bg-machine text-surface">
        <div className="mx-auto flex max-w-page items-center justify-between px-gutter-sm py-3">
          <span className="font-heading text-lg font-semibold">{business.name}</span>
          <a
            href="#tokens"
            className="rounded-control border border-surface px-3 py-2 text-sm font-medium"
          >
            Token check
          </a>
        </div>
      </header>

      <main id="tokens" className="mx-auto max-w-page px-gutter-sm py-section-mobile">
        <h1 className="text-h1 text-ink">{business.name}</h1>
        <p className="mt-2 text-md text-muted">{business.tagline}</p>
        <p className="mt-4 max-w-[70ch] text-base">
          Scaffold smoke page. It shows the two self-hosted fonts, the theme colours and the focus
          ring. No catalogue, no enquiry list yet.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-plate border border-weld bg-surface p-4">
            <h2 className="text-lg">Headings, Barlow Condensed</h2>
            <p className="mt-1 text-sm text-muted">
              Body and UI, Public Sans. Specifications use tabular figures.
            </p>
          </div>
          <div className="rounded-plate border border-edge bg-plate p-4">
            <h2 className="text-lg">Specifications</h2>
            <p className="spec-values mt-1 text-sm">12.5 mm · 150 lb · 6 m · 2.4 mm</p>
          </div>
        </section>

        <section className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            className="min-h-11 rounded-control bg-stencil px-4 font-medium text-ink"
          >
            Stencil action
          </button>
          <a
            href="#tokens"
            className="inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 font-medium text-ink"
          >
            Outlined link
          </a>
        </section>
      </main>

      <footer className="surface-machine bg-machine px-gutter-sm py-6 text-surface">
        <p className="mx-auto max-w-page text-sm">
          Tab through the page to check the focus ring: machine on light, stencil on machine.
        </p>
      </footer>
    </div>
  );
}

export default App;
