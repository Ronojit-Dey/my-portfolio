import FolderCard from "@/ui/FolderCard";
import { projectEntries } from "@/lib/data";

export default function Projects() {
  return (
    <section className="py-margin-lg" id="projects">
      <div className="bg-on-background border-4 border-black shadow-neo-lg rounded-[32px] md:rounded-[40px] p-4 sm:p-6 md:p-16">
        <div className="flex justify-between items-end mb-margin-md flex-wrap gap-4 px-2">
          <div>
            <h2 className="font-display text-headline-md md:text-headline-lg uppercase text-white mb-3">
              PROJECT_REPOS
            </h2>
            <div className="w-24 h-2 bg-primary-container border-2 border-white" />
          </div>
          <a
            href="https://github.com/Ronojit-Dey"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-sm md:text-base uppercase underline decoration-4 underline-offset-4 text-white hover:text-primary-container transition-colors"
          >
            VIEW_ALL_GITHUB
          </a>
        </div>

        {/* Mobile 2-Pair Layout Matrix config (2 cols on mobile, 3 cols on large display) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-10 mt-12">
          {projectEntries.map((project, index) => {
            // Hardcoded structural layout checkerboard tone assignments:
            // Box 1 (idx 0) -> white, Box 2 (idx 1) -> orange, Box 3 (idx 2) -> white
            // Box 4 (idx 3) -> orange, Box 5 (idx 4) -> white, Box 6 (idx 5) -> orange
            const assignedTone = index % 2 === 0 ? "neutral" : "accent";

            return (
              <FolderCard 
                key={project.title} 
                {...project} 
                tone={assignedTone} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}