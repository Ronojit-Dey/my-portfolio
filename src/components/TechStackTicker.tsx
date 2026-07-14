"use client";

import { techMatrix } from "@/lib/data";

export default function TechStack() {
  return (
    <section className="py-margin-lg px-4 max-w-container-max mx-auto" id="stack">
      {/* Neo-Brutalism Header Section */}
      <div className="mb-12">
        <h2 className="font-display text-headline-md md:text-headline-lg uppercase text-black mb-3 border-l-8 border-black pl-4">
          CORE_TECH_MATRIX
        </h2>
        <p className="font-body text-body-md text-gray-700 max-w-2xl mt-2">
          Structured execution environments and pipeline toolkits deployed across data analytics, quality assurance frameworks, and automated system scripts.
        </p>
      </div>

      {/* The 3-Pillar Structural Grid Layout */}
      {/* Responsive configuration: Stacked on mobile, 3 clean vertical boards on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {techMatrix.map((category, idx) => {
          // Asymmetrical logic matching our folder theme: Alternating White and Orange core panels
          const isAccent = idx === 1; 
          const bgClass = isAccent 
            ? "bg-primary-container text-black" 
            : "bg-white text-black";

          return (
            <div key={category.groupName} className="relative group">
              {/* Hard shadow layer behind each column box */}
              <div className="absolute inset-0 translate-x-2 translate-y-2 bg-black rounded-lg" aria-hidden="true" />
              
              {/* Main Structural Column Board */}
              <div className={`relative border-4 border-black rounded-lg ${bgClass} p-6 h-full flex flex-col justify-between z-10`}>
                
                {/* Board Label Header Block */}
                <div>
                  <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-4">
                    <h3 className="font-display text-headline-sm uppercase tracking-tight font-black">
                      {category.groupName}
                    </h3>
                    <span className={`font-display text-xs px-2 py-0.5 border-2 border-black font-bold shadow-neo-sm ${isAccent ? 'bg-white' : 'bg-primary-container'}`}>
                      0{idx + 1}
                    </span>
                  </div>
                  <p className={`font-body text-xs md:text-sm mb-6 ${isAccent ? 'text-black/80' : 'text-gray-600'}`}>
                    {category.description}
                  </p>
                </div>

                {/* Inside Skill Item Iteration List */}
                <div className="space-y-4 flex-grow">
                  {category.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.name} className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center font-display text-xs md:text-sm font-bold tracking-wide">
                          <div className="flex items-center gap-2">
                            <Icon size={16} strokeWidth={2.5} className="shrink-0" />
                            <span>{item.name}</span>
                          </div>
                          <span>{item.level}</span>
                        </div>
                        
                        {/* Neo-Brutalism Progress Loading Bar Indicator */}
                        <div className="w-full h-4 bg-gray-200 border-2 border-black rounded-none overflow-hidden relative">
                          <div 
                            className={`h-full border-r-2 border-black transition-all duration-1000 ease-out ${isAccent ? 'bg-white' : 'bg-primary-container'}`}
                            style={{ width: item.level }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}