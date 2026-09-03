export default function Steps() {
  const steps = [
    { n: "Step 1", title: "{{STEP_1_TITLE}}", desc: "{{STEP_1_DESC}}" },
    { n: "Step 2", title: "{{STEP_2_TITLE}}", desc: "{{STEP_2_DESC}}" },
    { n: "Step 3", title: "{{STEP_3_TITLE}}", desc: "{{STEP_3_DESC}}" },
  ];

  return (
    <section className="bg-muted/40 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.n}
              className="rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-card-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
