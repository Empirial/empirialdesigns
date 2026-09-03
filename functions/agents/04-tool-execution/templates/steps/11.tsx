export default function Steps() {
  const steps = [
    { n: "01", title: "{{STEP_1_TITLE}}", desc: "{{STEP_1_DESC}}" },
    { n: "02", title: "{{STEP_2_TITLE}}", desc: "{{STEP_2_DESC}}" },
    { n: "03", title: "{{STEP_3_TITLE}}", desc: "{{STEP_3_DESC}}" },
  ];

  return (
    <section className="border-y-2 border-foreground bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-6 max-w-xl border-l-2 border-foreground pl-4 text-sm font-medium leading-relaxed text-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <div className="mt-12 grid grid-cols-1 border-2 border-foreground sm:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className={`flex flex-col items-start p-8 ${i > 0 ? "border-t-2 border-foreground sm:border-l-2 sm:border-t-0" : ""}`}
            >
              <span className="font-display text-4xl font-extrabold tracking-tight text-foreground">
                {step.n}
              </span>
              <h3 className="mt-5 font-display text-xl font-extrabold uppercase tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
