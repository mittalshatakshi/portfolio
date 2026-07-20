import Section from "@/components/Section";
import { IconGraduationCap } from "@/components/Icons";
import { resume } from "@/data/resume";

export default function Education() {
  return (
    <Section id="education" title="education">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {resume.education.map((item) => (
          <div
            key={item.degree}
            className="rounded-lg border border-edge bg-surface p-5"
          >
            <div className="flex items-center gap-2.5">
              <IconGraduationCap className="h-4 w-4 shrink-0 text-accent" />
              <h3 className="font-mono text-base font-semibold">
                {item.degree}
              </h3>
            </div>
            <p className="mt-2 text-sm text-muted">{item.institution}</p>
            <p className="mt-4 flex items-center justify-between font-mono text-xs text-muted">
              <span>{item.period}</span>
              <span className="text-accent">{item.grade}</span>
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
