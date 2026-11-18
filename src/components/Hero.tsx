import Image from "next/image";
import Button from "@/ui/Button";
import RevealImage from "@/ui/RevealImage";
import { siteConfig } from "@/lib/siteConfig";

export default function Hero() {
  return (
    <section className="py-margin-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
      <div className="lg:col-span-8">
        <p className="mb-4 font-mono text-label-mono uppercase">
  {siteConfig.name} // {siteConfig.jobTitle} // {siteConfig.city}, {siteConfig.countryCode}
      </p>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase leading-none mb-gutter">
          DEVELOPMENT,
          <br className="hidden sm:block" />
          <span className="text-primary-container"> AUTOMATION</span>,
          <br className="hidden sm:block" />
          DATA ANALYTICS
        </h1>
        <p className="font-body text-body-lg max-w-xl mb-margin-md">
          Architecting high-performance backends and data pipelines that turn raw chaos into
          actionable intelligence. Precision-driven engineering with a brutalist edge.
        </p>
        
        {/* Responsive Button Group */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-margin-sm w-full sm:w-auto">
          <a href="#contact" className="w-full sm:w-auto">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto justify-center">
              START_COLLAB
            </Button>
          </a>
          <a href="#projects" className="w-full sm:w-auto">
            <Button variant="white" size="lg" className="w-full sm:w-auto justify-center">
              VIEW_REPOS
            </Button>
          </a>
        </div>
      </div>

      <div className="lg:col-span-4 mt-8 lg:mt-0 w-full">
        {/* Constrained max-width container for mobile balance */}
        <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-none mx-auto aspect-square border-4 border-black shadow-[6px_6px_0px_0px_#f97316] bg-surface-variant overflow-hidden">
  <RevealImage src="/my_image.webp" alt="Ranajit Dey, Data Analyst based in Kolkata" priority />

  <div className="absolute bottom-0 left-0 right-0 bg-black text-white p-4 font-mono text-label-mono">
    ID: DATA ANALYST | Active
  </div>
</div>
      </div>
    </section>
  );
}