import { IconGitHub, IconLinkedIn, IconMail } from "@/components/Icons";
import { resume } from "@/data/resume";

export default function Footer() {
  const { profile } = resume;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-edge">
      <div className="container-site flex flex-col-reverse items-center gap-4 py-8 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {year} {profile.name}
          <span aria-hidden="true"> · </span>
          <span aria-hidden="true" className="text-accent">
            exit 0
          </span>
        </p>
        <div className="flex items-center gap-1">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in new tab)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
          >
            <IconGitHub />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in new tab)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
          >
            <IconLinkedIn />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
          >
            <IconMail />
          </a>
        </div>
      </div>
    </footer>
  );
}
