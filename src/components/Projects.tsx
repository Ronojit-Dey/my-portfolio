import Image from "next/image";
import Button from "@/ui/Button";
import { projectEntries } from "@/lib/data";

export default function Projects() {
  return (
    <section className="py-margin-lg" id="projects">
      <div className="flex justify-between items-end mb-margin-md">
        <h2 className="font-display text-headline-lg uppercase border-l-8 border-black pl-4">
          PROJECT_REPOS
        </h2>
        <a
          href="#"
          className="font-display uppercase underline decoration-4 underline-offset-4 hover:text-primary-container"
        >
          VIEW_ALL_GITHUB
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {projectEntries.map((project) => {
          const Icon = project.icon;
          return (
            <div
              key={project.title}
              className={[
                "border-4 border-black p-gutter shadow-neo flex flex-col justify-between",
                project.bg,
                project.span === "large" ? "md:col-span-7 min-h-[400px]" : "md:col-span-5",
              ].join(" ")}
            >
              <div>
                {project.image && (
                  <div className="relative w-full h-48 border-4 border-black mb-6 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex justify-between items-start mb-gutter">
                  <h3
                    className={`font-display text-headline-md uppercase leading-tight ${project.textColor}`}
                  >
                    {project.title}
                  </h3>
                  {!project.image && (
                    <Icon className={project.textColor} size={36} strokeWidth={2} />
                  )}
                </div>
                <p className={`font-body mb-margin-md ${project.textColor}`}>
                  {project.description}
                </p>
              </div>

              <div className="flex gap-4">
                {project.actions.map((action) => (
                  <Button key={action.label} variant={action.tone} size="md">
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
