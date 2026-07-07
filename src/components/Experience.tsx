import FramedBox from "@/ui/FramedBox";
import { experienceEntries } from "@/lib/data";

const markerBg = {
  primary: "bg-primary-container",
  secondary: "bg-secondary-fixed",
};

export default function Experience() {
  return (
    <section className="py-margin-lg" id="experience">
      <h2 className="font-display text-headline-lg uppercase mb-margin-md border-l-8 border-black pl-4">
        EXPERIENCE_LOG
      </h2>

      <div className="relative pl-8 md:pl-12 border-l-4 border-black space-y-gutter ml-4">
        {experienceEntries.map((entry) => (
          <div className="relative" key={entry.role}>
            <div
              className={`absolute -left-[44px] md:-left-[52px] top-6 w-6 h-6 border-4 border-black ${markerBg[entry.markerTone]}`}
            />
            <FramedBox className="p-gutter">
              <div className="flex flex-col md:flex-row justify-between mb-4">
                <h3 className="font-display text-headline-md uppercase">{entry.role}</h3>
                <span className="font-mono text-label-mono bg-black text-white px-3 py-1 self-start">
                  {entry.period}
                </span>
              </div>
              <p className="font-body text-body-md mb-gutter">
                {entry.company} // {entry.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs border-2 border-black px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FramedBox>
          </div>
        ))}
      </div>
    </section>
  );
}
