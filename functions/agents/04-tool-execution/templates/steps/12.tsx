export default function Steps() {
  const steps = [
    { n: "01", title: "{{STEP_1_TITLE}}", desc: "{{STEP_1_DESC}}" },
    { n: "02", title: "{{STEP_2_TITLE}}", desc: "{{STEP_2_DESC}}" },
    { n: "03", title: "{{STEP_3_TITLE}}", desc: "{{STEP_3_DESC}}" },
  ];

  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-foreground">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <div className="mt-12 divide-y divide-border border-t border-border">
          {steps.map((step) => (
            <div key={step.n} className="flex items-start gap-5 py-7">
              <span className="mt-0.5 shrink-0 font-display text-sm font-medium text-muted-foreground">
                {step.n}
              </span>
              <div>
                <h3 className="font-display text-base font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
