interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20">
      <div className="container-site py-14 md:py-20">
        <div className="mb-8 flex items-center gap-4 md:mb-10">
          <h2
            id={`${id}-heading`}
            className="font-mono text-xl font-semibold tracking-tight md:text-2xl"
          >
            <span aria-hidden="true" className="text-accent">
              ##{" "}
            </span>
            {title}
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-edge" />
        </div>
        {children}
      </div>
    </section>
  );
}
