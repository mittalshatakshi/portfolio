import Section from "@/components/Section";
import { resume } from "@/data/resume";

export default function Skills() {
  return (
    <Section id="skills" title="skills">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
        {resume.skills.map((group) => (
          <div
            key={group.label}
            className="rounded-lg border border-edge bg-surface p-5"
          >
            <h3 className="font-mono text-sm font-medium text-accent">
              <span aria-hidden="true" className="text-muted">
                {"// "}
              </span>
              {group.label}
            </h3>
            <ul role="list" className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-edge bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink/90"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
