import Section from "@/components/Section";
import { IconCheck } from "@/components/Icons";
import { resume } from "@/data/resume";

export default function Experience() {
  return (
    <Section id="experience" title="experience">
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[11px] w-px bg-edge"
        />
        <ol role="list" className="space-y-12">
          {resume.experience.map((role) => (
            <li key={role.company} className="relative pl-12">
              <span
                aria-hidden="true"
                className={`absolute top-0.5 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-canvas ${
                  role.current ? "border-accent" : "border-edge"
                }`}
              >
                {role.current ? (
                  <span className="pulse-soft h-2 w-2 rounded-full bg-accent" />
                ) : (
                  <IconCheck className="h-3 w-3 text-muted" />
                )}
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="font-mono text-lg font-semibold md:text-xl">
                  {role.company}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-xs ${
                    role.current
                      ? "border-accent/40 bg-accent-soft text-accent"
                      : "border-edge text-muted"
                  }`}
                >
                  {role.current ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                  ) : (
                    <IconCheck className="h-3 w-3" />
                  )}
                  {role.period}
                </span>
              </div>

              <p className="mt-1.5 font-mono text-sm text-muted">
                {role.title}
              </p>

              <ul role="list" className="mt-4 space-y-2.5">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-[15px] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-px select-none font-mono text-accent"
                    >
                      ▸
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
