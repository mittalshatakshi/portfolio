import MobileNav from "@/components/MobileNav";
import ThemeToggle from "@/components/ThemeToggle";
import { IconGitHub, IconLinkedIn } from "@/components/Icons";
import { resume } from "@/data/resume";

const NAV_ITEMS = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#education", label: "education" },
];

export default function Header() {
  const { profile } = resume;

  return (
    <header className="sticky top-0 z-50 border-b border-edge bg-canvas/85 backdrop-blur">
      <div className="container-site flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          className="font-mono text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          <span aria-hidden="true" className="text-accent">
            ~/
          </span>
          shatakshi-mittal
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul role="list" className="flex items-center gap-6 font-mono text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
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
          <ThemeToggle />
          <MobileNav items={NAV_ITEMS} />
        </div>
      </div>
    </header>
  );
}
