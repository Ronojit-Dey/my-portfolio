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
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzkm1yj7y6s7AIgCIaeznxm6KGNjkQwYv6ZP6qJiVldhavqrYnzlBRzSwpgaSFtmAF2EZlfRfBz919AtbfJYYIBykgE6Z1WlSnW3BNe56p0cv534gETwZv9xMZGOUbR-q0H-Yr-EP-8tIhvrVxDgzlBJGjfhtDH-lXEMLftDvxEjyisF3Jme4rPWsPl5tLHQ5dpn8o2Jk67lIxDe4OGCrAMmXP-SL-8dvgRuGyVTPw2UduOYtf6lH10Q"
            alt="Alex Chen, software engineer and architect, portrait"
            fill
            className="object-cover grayscale"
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
