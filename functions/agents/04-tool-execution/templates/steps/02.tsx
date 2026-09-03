export default function Steps() {
  const steps = [
    { n: "1", title: "{{STEP_1_TITLE}}", desc: "{{STEP_1_DESC}}" },
    { n: "2", title: "{{STEP_2_TITLE}}", desc: "{{STEP_2_DESC}}" },
    { n: "3", title: "{{STEP_3_TITLE}}", desc: "{{STEP_3_DESC}}" },
  ];

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <ol className="mt-12 space-y-10 border-l border-border pl-8">
          {steps.map((step) => (
            <li key={step.n} className="relative">
              <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border border-border bg-primary text-sm font-semibold text-primary-foreground">
                {step.n}
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
