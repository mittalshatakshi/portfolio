import Section from "@/components/Section";
import { IconFolder } from "@/components/Icons";
import { resume } from "@/data/resume";

export default function Projects() {
  return (
    <Section id="projects" title="selected projects">
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {resume.projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col rounded-lg border border-edge bg-surface p-5 transition-colors hover:border-accent/50 md:p-6"
          >
            <div className="flex items-center gap-2.5">
              <IconFolder className="h-4 w-4 shrink-0 text-accent" />
              <h3 className="font-mono text-base font-semibold">
                {project.name}
              </h3>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
            <ul role="list" className="mt-5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-accent/20 bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
