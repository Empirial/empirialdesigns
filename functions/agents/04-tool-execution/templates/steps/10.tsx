export default function Steps() {
  const steps = [
    { n: "01", title: "{{STEP_1_TITLE}}", desc: "{{STEP_1_DESC}}" },
    { n: "02", title: "{{STEP_2_TITLE}}", desc: "{{STEP_2_DESC}}" },
    { n: "03", title: "{{STEP_3_TITLE}}", desc: "{{STEP_3_DESC}}" },
  ];

  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.n}
              className="rounded-3xl border border-border/60 bg-[hsl(var(--card)/0.6)] p-8 backdrop-blur-xl transition-transform duration-200 ease-out hover:-translate-y-1"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground">
                {step.n}
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold tracking-[-0.01em] text-card-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
