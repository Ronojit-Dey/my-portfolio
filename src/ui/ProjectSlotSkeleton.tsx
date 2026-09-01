interface ProjectSlotSkeletonProps {
  slotNumber: number;
}

export default function ProjectSlotSkeleton({ slotNumber }: ProjectSlotSkeletonProps) {
  return (
    <div className="relative flex flex-col h-full min-h-[260px] sm:min-h-[300px] border-4 border-black bg-white p-4 sm:p-6 shadow-neo transition-transform hover:-translate-y-1">
      {/* Folder Tab */}
      <div className="absolute -top-4 left-4 bg-black text-white px-3 py-1 border-2 border-black font-mono text-[10px] sm:text-xs font-black uppercase">
        ARCHIVE_SLOT_0{slotNumber}
      </div>

      {/* Blueprint Grid Watermark Background */}
      <div 
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "16px 16px"
        }}
      />

      {/* Angled Neo-Brutalist Rubber Stamp */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 border-4 border-black px-4 py-2 font-display text-sm sm:text-base font-black uppercase tracking-wider text-black bg-primary-container shadow-neo-sm pointer-events-none whitespace-nowrap">
        DEPLOY_PENDING
      </div>

      {/* Main Body */}
      <div className="flex-1 flex flex-col justify-between pt-4 opacity-50">
        <div>
          <div className="w-16 h-3 bg-zinc-300 border border-black mb-3" />
          <div className="w-3/4 h-5 bg-zinc-900 border border-black mb-2" />
          <div className="space-y-1.5 mt-3">
            <div className="w-full h-2.5 bg-zinc-200 border border-zinc-400" />
            <div className="w-5/6 h-2.5 bg-zinc-200 border border-zinc-400" />
            <div className="w-2/3 h-2.5 bg-zinc-200 border border-zinc-400" />
          </div>
        </div>

        {/* Footer Specs Box */}
        <div className="mt-4 pt-3 border-t-2 border-black flex items-center justify-between font-mono text-[10px] sm:text-xs text-black">
          <span>SPEC: DATA_STACK</span>
          <span>INIT // NULL</span>
        </div>
      </div>
    </div>
  );
}