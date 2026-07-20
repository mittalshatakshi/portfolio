import Section from "@/components/Section";
import { resume } from "@/data/resume";

export default function About() {
  return (
    <Section id="about" title="about">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
        <div className="max-w-3xl space-y-4">
          {resume.profile.about.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="grid grid-cols-2 gap-3">
          {resume.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-1 rounded-lg border border-edge bg-surface p-4"
            >
              <dt className="text-xs leading-snug text-muted">{stat.label}</dt>
              <dd className="font-mono text-2xl font-semibold text-accent">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
