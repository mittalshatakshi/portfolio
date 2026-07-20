import LinkButton from "@/components/LinkButton";
import Pipeline from "@/components/Pipeline";
import Terminal from "@/components/Terminal";
import {
  IconDownload,
  IconGitHub,
  IconLinkedIn,
  IconMail,
} from "@/components/Icons";
import { resume } from "@/data/resume";

export default function Hero() {
  const { profile } = resume;

  return (
    <section id="top" aria-label="Introduction" className="relative">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[30rem] opacity-60"
      />
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[26rem]"
      />
      <div className="container-site relative pt-14 pb-14 md:pt-24 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-16">
          <div>
            <h1 className="font-mono text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-4 font-mono text-lg text-accent sm:text-xl md:text-2xl">
              {profile.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton
                href={profile.resumePath}
                variant="primary"
                download
                icon={<IconDownload />}
              >
                Download Resume
              </LinkButton>
              <LinkButton href={`mailto:${profile.email}`} icon={<IconMail />}>
                Email
              </LinkButton>
              <LinkButton
                href={profile.linkedin}
                external
                icon={<IconLinkedIn />}
              >
                LinkedIn
              </LinkButton>
              <LinkButton href={profile.github} external icon={<IconGitHub />}>
                GitHub
              </LinkButton>
            </div>
          </div>

          <Terminal />
        </div>

        <div className="mt-12 lg:mt-16">
          <Pipeline />
        </div>
      </div>
    </section>
  );
}
