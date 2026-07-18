import Contact from "@/components/Contact";
import { tickerStatus } from "@/lib/data";

export default function Footer() {
  const doubled = [...tickerStatus, ...tickerStatus];

  return (
    <footer className="mt-margin-lg bg-surface-container-highest border-t-4 border-black">
      <div className="max-w-container-max mx-auto px-margin-md py-margin-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-margin-lg items-start">
          <Contact />

          <div className="flex flex-col md:items-end justify-between h-full">
            <div className="flex gap-margin-md font-display uppercase mb-8">
              <a  href="https://github.com/Ronojit-Dey"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-container transition-colors"
          >
            GITHUB
              </a>
              <a href="https://www.linkedin.com/in/ranajit-dey-4b8911275/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-container transition-colors"
          >
            LINKEDIN
              </a>
              <a href="https://x.com/Rono_Jit_"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-container transition-colors"
          >
            TWITTER
              </a>
              <a href="/privacy" className="hover:text-primary-container transition-colors">
                PRIVACY_POLICY
                </a>
            </div>
            <div className="font-mono text-label-mono uppercase text-on-surface-variant text-right">
              SYSTEM_STABLE_2026 © ALL RIGHTS RESERVED
              <br />
              V.2.0.4
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black text-white py-2 ticker-wrap border-t-4 border-black">
        <div className="ticker-track flex gap-12 font-mono animate-ticker w-max">
          {doubled.map((item, i) => (
            <span key={`${item.label}-${i}`}>
              {item.label} <span className="text-secondary-fixed-dim">{item.value}</span> //
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
