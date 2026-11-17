import LocationMap from "@/ui/LocationMap";
import Button from "@/ui/Button";
import { siteConfig } from "@/lib/siteConfig";

const facts = [
  { label: "CITY", value: siteConfig.city },
  { label: "STATE", value: siteConfig.region },
  { label: "COUNTRY", value: siteConfig.country },
  { label: "TIMEZONE", value: siteConfig.timezone },
  { label: "WORK_MODE", value: siteConfig.workMode },
];

/**
 * Server component on purpose: all the text below is plain HTML in the initial response,
 * which is what search engines index. The map is decoration; this text is the SEO content.
 */
export default function Location() {
  return (
    <section id="location" className="py-margin-lg" aria-labelledby="location-heading">
      <h2
        id="location-heading"
        className="mb-margin-md border-l-8 border-black pl-4 font-display text-headline-lg uppercase"
      >
        Based in {siteConfig.city}, {siteConfig.country}
      </h2>

      <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LocationMap />
        </div>

        <div className="lg:col-span-5">
          <p className="mb-gutter font-body text-body-lg">
            <strong>{siteConfig.name}</strong> is a {siteConfig.jobTitle} based in {siteConfig.city},{" "}
            {siteConfig.region}, {siteConfig.country}. Working in {siteConfig.timezone} and open to
            remote collaboration.
          </p>

          <dl className="mb-gutter border-4 border-black shadow-neo">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={[
                  "flex items-baseline justify-between gap-4 px-4 py-3",
                  i % 2 === 0 ? "bg-white" : "bg-surface-container-low",
                  i < facts.length - 1 ? "border-b-4 border-black" : "",
                ].join(" ")}
              >
                <dt className="font-mono text-label-mono uppercase text-on-surface-variant">{f.label}</dt>
                <dd className="text-right font-display text-headline-md uppercase leading-none">{f.value}</dd>
              </div>
            ))}
          </dl>

          {siteConfig.relocationNote && (
            <p className="mb-gutter inline-block border-4 border-black bg-tertiary-fixed px-3 py-1 font-mono text-label-mono uppercase">
              {siteConfig.relocationNote}
            </p>
          )}

          <div>
            <Button as="a" href="#contact" variant="primary" size="lg">
              GET_IN_TOUCH
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}