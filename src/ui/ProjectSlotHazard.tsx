interface ProjectSlotHazardProps {
  slotNumber: number;
}

export default function ProjectSlotHazard({ slotNumber }: ProjectSlotHazardProps) {
  return (
    <div className="relative flex flex-col h-full min-h-[260px] sm:min-h-[300px] border-4 border-dashed border-zinc-700 bg-zinc-950 p-4 sm:p-6 shadow-neo transition-transform hover:-translate-y-1">
      {/* Folder Tab with Industrial Hazard Stripe */}
      <div 
        className="absolute -top-4 left-4 px-3 py-1 border-2 border-black font-mono text-[10px] sm:text-xs font-black uppercase text-black"
        style={{
          background: "repeating-linear-gradient(45deg, #f97316, #f97316 8px, #000 8px, #000 16px)",
          color: "#fff"
        }}
      >
        <span className="bg-black text-orange-500 px-1 py-0.5 border border-orange-500">
          SLOT_0{slotNumber} // WIP
        </span>
      </div>

      {/* Main Body */}
      <div className="flex-1 flex flex-col justify-between pt-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-400">
              PIPELINE_ACTIVE
            </span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-black uppercase text-zinc-100 tracking-tight mb-2">
            STAGING_ENVIRONMENT
          </h3>

          <p className="font-body text-xs sm:text-sm text-zinc-400 line-clamp-3">
            Data pipeline and automated testing module undergoing production integration and benchmark audits.
          </p>
        </div>

        {/* Footer Terminal Stamp */}
        <div className="mt-4 pt-3 border-t-2 border-dashed border-zinc-800 flex items-center justify-between font-mono text-[10px] sm:text-xs text-zinc-400">
          <span>BRANCH // DEV</span>
          <span className="text-orange-400 font-bold">[ETA: UPCOMING]</span>
        </div>
      </div>
    </div>
  );
}