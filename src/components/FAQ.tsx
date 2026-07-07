import { ChevronDown } from "lucide-react";
import FramedBox from "@/ui/FramedBox";
import { faqEntries } from "@/lib/data";

export default function FAQ() {
  return (
    <section className="py-margin-lg" id="faq">
      <h2 className="font-display text-headline-lg uppercase mb-margin-md border-l-8 border-black pl-4">
        SYSTEM_FAQ
      </h2>

      <div className="space-y-4">
        {faqEntries.map((entry) => (
          <FramedBox
            as="details"
            key={entry.question}
            className="group open:bg-surface-container-low transition-all [&]:p-0"
          >
            <summary className="list-none p-gutter cursor-pointer flex justify-between items-center font-display text-headline-md uppercase gap-4">
              <span>{entry.question}</span>
              <ChevronDown className="shrink-0 group-open:rotate-180 transition-transform" />
            </summary>
            <div className="px-gutter pb-gutter font-body text-body-md">{entry.answer}</div>
          </FramedBox>
        ))}
      </div>
    </section>
  );
}
