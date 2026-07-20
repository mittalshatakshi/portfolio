import Section from "@/components/Section";
import {
  IconActivity,
  IconCloud,
  IconFolder,
  IconInfinity,
  IconServer,
  IconTerminalSquare,
  IconWrench,
} from "@/components/Icons";
import { resume } from "@/data/resume";

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> =
  {
    "Automation & Scripting": IconTerminalSquare,
    "CI/CD & Infrastructure": IconInfinity,
    "Cloud & Containers": IconCloud,
    Observability: IconActivity,
    "Engineering Tools": IconWrench,
    Platforms: IconServer,
  };

export default function Skills() {
  return (
    <Section id="skills" title="skills">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
        {resume.skills.map((group) => {
          const Icon = GROUP_ICONS[group.label] ?? IconFolder;
          return (
            <div
              key={group.label}
              className="rounded-lg border border-edge bg-surface p-5"
            >
              <h3 className="flex items-center gap-2.5 font-mono text-sm font-medium text-accent">
                <Icon className="h-4 w-4 shrink-0" />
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
          );
        })}
      </div>
    </Section>
  );
}
