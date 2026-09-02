interface ProjectSlotHazardProps {
  slotNumber: number;
}

export default function ProjectSlotHazard({ slotNumber }: ProjectSlotHazardProps) {
  return (
    <div className="relative flex flex-col h-full min-h-[240px] sm:min-h-[300px] border-4 border-dashed border-zinc-700 bg-zinc-950 p-3 sm:p-6 shadow-neo transition-transform hover:-translate-y-1 ">
      {/* Folder Tab with Industrial Hazard Stripe */}
      <div 
        className="absolute -top-3 sm:-top-4 left-2 sm:left-4 px-2 sm:px-3 py-0.5 sm:py-1 border-2 border-black font-mono text-[9px] sm:text-xs font-black uppercase text-black max-w-[85%]"
        style={{
          background: "repeating-linear-gradient(45deg, #f97316, #f97316 6px, #000 6px, #000 12px)",
          color: "#fff"
        }}
      >
        <span className="bg-black text-orange-500 px-1 py-0.2 border border-orange-500 whitespace-nowrap inline-block">
          SLOT_0{slotNumber} // WIP
        </span>
      </div>

      {/* Main Body */}
      <div className="flex-1 flex flex-col justify-between pt-3 sm:pt-4">
        <div>
          {/* Status Row */}
          <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-orange-500" />
            </span>
            <span className="font-mono text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-orange-400 truncate">
              WORK IN PROGRESS
            </span>
          </div>

          {/* Headline */}
          <h3 className="font-display text-sm sm:text-lg lg:text-xl font-black uppercase text-zinc-100 tracking-tight mb-2 leading-tight break-words">
            DEPLOY PENDING
          </h3>

          {/* Description */}
          <p className="font-body text-[11px] sm:text-xs text-zinc-400 line-clamp-3 leading-relaxed">
            Data pipeline and automated testing module undergoing production integration and benchmark audits.
          </p>
        </div>

        {/* Footer Terminal Stamp */}
        <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t-2 border-dashed border-zinc-800 flex items-center justify-between font-mono text-[9px] sm:text-xs text-zinc-400">
          <span className="truncate">BRANCH // DEV</span>
          <span className="text-orange-400 font-bold shrink-0 ml-1">[ETA: WIP]</span>
        </div>
      </div>
    </div>
  );
}