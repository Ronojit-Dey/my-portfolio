import Chip from "@/ui/Chip";
import { stackItems } from "@/lib/data";

export default function TechStackTicker() {
  // Render the list twice back-to-back; the animation slides exactly -50%,
  // so the seam between the two copies is invisible mid-scroll.
  const doubled = [...stackItems, ...stackItems];

  return (
    <section className="py-gutter border-y-4 border-black mb-margin-lg" id="stack">
      <div className="ticker-wrap">
        <div className="ticker-track flex gap-gutter items-center animate-ticker w-max">
          {doubled.map((item, i) => (
            <Chip key={`${item.label}-${i}`} tone={item.tone} icon={<item.icon size={18} />}>
              {item.label}
            </Chip>
          ))}
        </div>
      </div>
    </section>
  );
}
