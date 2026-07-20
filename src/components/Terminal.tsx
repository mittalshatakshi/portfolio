import { resume } from "@/data/resume";

/**
 * Decorative fake terminal session for the hero. Everything it "prints"
 * duplicates real content that is already available as accessible text,
 * so the whole window is hidden from assistive tech.
 */
export default function Terminal() {
  const { user, host, entries } = resume.profile.terminal;

  const prompt = (
    <>
      <span className="text-accent">
        {user}@{host}
      </span>
      <span className="text-muted">:~$</span>
    </>
  );

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-lg border border-edge bg-surface shadow-sm"
    >
      <div className="flex items-center gap-1.5 border-b border-edge bg-surface-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-edge" />
        <span className="h-2.5 w-2.5 rounded-full bg-edge" />
        <span className="h-2.5 w-2.5 rounded-full bg-edge" />
        <span className="ml-2 font-mono text-[11px] text-muted">
          {user}@{host}: ~
        </span>
      </div>

      <div className="space-y-3.5 p-4 font-mono text-[13px] leading-relaxed sm:p-5">
        {entries.map((entry, index) => (
          <div
            key={entry.cmd}
            className="term-line"
            style={{ animationDelay: `${index * 160}ms` }}
          >
            <p>
              {prompt} <span className="text-ink">{entry.cmd}</span>
            </p>
            <p className="text-muted">
              {entry.status && <span className="text-accent">● </span>}
              {entry.output}
            </p>
          </div>
        ))}
        <p
          className="term-line"
          style={{ animationDelay: `${entries.length * 160}ms` }}
        >
          {prompt}{" "}
          <span className="terminal-caret text-accent">▍</span>
        </p>
      </div>
    </div>
  );
}
