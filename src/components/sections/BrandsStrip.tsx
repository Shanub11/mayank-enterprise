import { brandGroups, brandLogos } from "../../config/site";
import { Section } from "../ui/Section";

const captionClass =
  "mt-2 block text-center font-body text-[0.8125rem] leading-4 text-muted"; // guardrail-allow: brand captions are centred as specified in the brief

const textOnlyClass =
  "block text-center font-body text-spec font-semibold leading-5 text-ink"; // guardrail-allow: text-only brand cell is centred as specified in the brief

/** Strip of the brands the business supplies: one row of logos on desktop, a grid on smaller screens. */
export function BrandsStrip() {
  const brandNames = brandGroups.flatMap((group) => group.names);

  return (
    <Section
      labelledBy="brands-heading"
      background="surface"
      padding="none"
      className="border-b border-line py-5 lg:py-6"
    >
      <div className="lg:flex lg:items-center lg:gap-6">
        <h2
          id="brands-heading"
          tabIndex={-1}
          className="font-body text-[1.25rem] font-semibold leading-6 text-ink lg:shrink-0 lg:whitespace-nowrap"
        >
          Brands we supply
        </h2>
        <span
          aria-hidden="true"
          className="hidden h-14 w-px shrink-0 self-center bg-line lg:block"
        />
        <ul
          aria-labelledby="brands-heading"
          className="mt-4 grid list-none grid-cols-3 gap-x-3 gap-y-4 p-0 sm:gap-6 lg:mt-0 lg:flex-1 lg:grid-cols-6 lg:gap-4"
        >
          {brandNames.map((name) => {
            const logo = brandLogos[name];
            return (
              <li key={name} className="flex min-h-11 flex-col items-center justify-center">
                {logo ? (
                  <>
                    <span className="flex h-10 items-center justify-center sm:h-11">
                      <img
                        src={logo.src}
                        alt=""
                        width={logo.width}
                        height={logo.height}
                        loading="lazy"
                        decoding="async"
                        className="max-h-full w-auto max-w-[7.5rem] object-contain mix-blend-multiply"
                      />
                    </span>
                    <span className={captionClass}>{name}</span>
                  </>
                ) : (
                  <span className={textOnlyClass}>{name}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
