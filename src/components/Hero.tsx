import LinkButton from "@/components/LinkButton";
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
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[26rem]"
      />
      <div className="container-site relative pt-16 pb-14 md:pt-28 md:pb-24">
        <p className="font-mono text-sm text-muted md:text-base">
          <span className="text-accent">$</span> whoami
          <span aria-hidden="true" className="terminal-caret text-accent">
            {" "}
            ▍
          </span>
        </p>

        <h1 className="mt-5 font-mono text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>

        <p className="mt-4 font-mono text-lg text-accent sm:text-xl md:text-2xl">
          {profile.title}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {profile.tagline}
        </p>

        <p className="mt-8 flex items-center gap-2.5 font-mono text-xs text-muted md:text-sm">
          <span aria-hidden="true" className="relative inline-flex h-2.5 w-2.5">
            <span className="pulse-soft absolute inset-0 rounded-full bg-accent/50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <span>
            status: <span className="text-accent">operational</span>
            <span aria-hidden="true"> · </span> 7+ yrs in production
          </span>
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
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
          <LinkButton href={profile.linkedin} external icon={<IconLinkedIn />}>
            LinkedIn
          </LinkButton>
          <LinkButton href={profile.github} external icon={<IconGitHub />}>
            GitHub
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
