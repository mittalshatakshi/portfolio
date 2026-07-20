import {
  IconActivity,
  IconFlask,
  IconGitCommit,
  IconPackage,
  IconRocket,
} from "@/components/Icons";

const STAGES = [
  { label: "commit", Icon: IconGitCommit },
  { label: "build", Icon: IconPackage },
  { label: "test", Icon: IconFlask },
  { label: "deploy", Icon: IconRocket },
  { label: "monitor", Icon: IconActivity, active: true },
];

/** Decorative CI/CD pipeline strip shown at the bottom of the hero. */
export default function Pipeline() {
  return (
    <div
      aria-hidden="true"
      className="rounded-lg border border-edge bg-surface p-4 sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between font-mono text-[11px]">
        <span className="text-muted">{"// delivery-pipeline"}</span>
        <span className="flex items-center gap-1.5 text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          passing
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {STAGES.map(({ label, Icon, active }, index) => (
          <div key={label} className="contents">
            {index > 0 && (
              <span className="h-px flex-1 -translate-y-[9px] bg-edge" />
            )}
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`relative flex h-9 w-9 items-center justify-center rounded-full border ${
                  active
                    ? "border-accent bg-accent-soft"
                    : "border-edge bg-surface-2"
                }`}
              >
                {active && (
                  <span className="pulse-soft absolute -inset-1 rounded-full border border-accent/40" />
                )}
                <Icon className="h-4 w-4 text-accent" />
              </span>
              <span className="font-mono text-[10px] text-muted">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
