import { Link } from "react-router-dom";

/** Enquiry band that leads to the enquiry list. */
export function EnquiryCta() {
  return (
    <section
      aria-labelledby="enquiry-cta-heading"
      className="surface-brand bg-forest text-surface"
    >
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-6 px-gutter-sm py-10 md:py-14">
        <div>
          <h2 id="enquiry-cta-heading" tabIndex={-1}>
            Send one enquiry for all your items
          </h2>
          <p className="mt-2 text-sm text-tint">
            Add products to your enquiry list and send one message by WhatsApp or email.
          </p>
        </div>
        <Link
          to="/enquiry"
          className="inline-flex min-h-11 items-center rounded-control bg-gold px-5 font-medium text-forest-deep"
        >
          Open enquiry list
        </Link>
      </div>
    </section>
  );
}
