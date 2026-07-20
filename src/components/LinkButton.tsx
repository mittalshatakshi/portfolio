interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  download?: boolean;
}

export default function LinkButton({
  href,
  children,
  icon,
  variant = "ghost",
  external = false,
  download = false,
}: LinkButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-md border px-4 py-2.5 font-mono text-sm transition-colors";
  const styles =
    variant === "primary"
      ? "border-transparent bg-accent text-accent-contrast hover:bg-accent/85"
      : "border-edge bg-transparent text-ink hover:border-accent/60 hover:text-accent";

  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} ${styles}`}
    >
      {icon}
      {children}
      {external && <span className="sr-only"> (opens in new tab)</span>}
    </a>
  );
}
