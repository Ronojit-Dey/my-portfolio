import Image from "next/image";
import Button from "@/ui/Button";

export default function Hero() {
  return (
    <section className="py-margin-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
      <div className="lg:col-span-8">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase leading-none mb-gutter">
          DEVELOPMENT,
          <br />
          <span className="text-primary-container">AUTOMATION</span>,
          <br />
          DATA ANALYTICS
        </h1>
        <p className="font-body text-body-lg max-w-xl mb-margin-md">
          Architecting high-performance backends and data pipelines that turn raw chaos into
          actionable intelligence. Precision-driven engineering with a brutalist edge.
        </p>
        <div className="flex flex-wrap gap-margin-sm">
          <Button variant="secondary" size="lg">
            START_COLLAB
          </Button>
          <Button variant="white" size="lg">
            VIEW_REPOS
          </Button>
        </div>
      </div>

      <div className="lg:col-span-4 mt-12 lg:mt-0">
        <div className="relative w-full aspect-square border-4 border-black shadow-neo bg-surface-variant overflow-hidden">
          
          {/* TEMPORARY COMMENTED OUT ORIGINAL BLACK & WHITE IMAGE CODE:
          <Image
            src="/my_and_shyanil.webp"
            alt="Ranajit Dey Picture"
            fill
            className="object-cover grayscale"
            priority
          />
          */}

          {/* TEMPORARY FULL-COLOR SELFIE REPLACEMENT CODE: */}
          <Image
            src="/my_and_shyanil.webp"
            alt="Ranajit and Shyanil Selfie"
            fill
            className="object-cover"
            priority
          />


          <div className="absolute bottom-0 left-0 right-0 bg-black text-white p-4 font-mono text-label-mono">
            ID: CORE_ENGINEER_01 // STABLE
          </div>
        </div>
      </div>
    </section>
  );
}
