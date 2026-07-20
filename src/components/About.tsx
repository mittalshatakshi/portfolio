import Section from "@/components/Section";
import { resume } from "@/data/resume";

export default function About() {
  return (
    <Section id="about" title="about">
      <div className="max-w-3xl space-y-4">
        {resume.profile.about.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
