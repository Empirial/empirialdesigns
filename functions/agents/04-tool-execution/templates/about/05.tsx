export default function About() {
  const milestones = [
    { year: "{{MILESTONE_1_YEAR}}", text: "{{MILESTONE_1_TEXT}}" },
    { year: "{{MILESTONE_2_YEAR}}", text: "{{MILESTONE_2_TEXT}}" },
    { year: "{{MILESTONE_3_YEAR}}", text: "{{MILESTONE_3_TEXT}}" },
    { year: "{{MILESTONE_4_YEAR}}", text: "{{MILESTONE_4_TEXT}}" },
    { year: "{{MILESTONE_5_YEAR}}", text: "{{MILESTONE_5_TEXT}}" },
  ].filter((milestone) => milestone.year && milestone.year.trim());

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold tracking-[-0.02em] text-foreground md:text-4xl">
            {{HEADING}}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {{BODY_PARAGRAPH_1}}
          </p>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-12">
            {milestones.map((milestone, i) => {
              const isLeft = i % 2 === 0;
              const content = (
                <div className={isLeft ? "md:pr-8 md:text-right" : "md:pl-8"}>
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                    {milestone.year}
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    {milestone.text}
                  </p>
                </div>
              );
              return (
                <li
                  key={i}
                  className="relative flex flex-col gap-2 pl-12 md:grid md:grid-cols-2 md:gap-8 md:pl-0"
                >
                  <div className="absolute left-4 top-1 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background md:left-1/2" />
                  {isLeft ? content : <div className="hidden md:block" />}
                  {isLeft ? <div className="hidden md:block" /> : content}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
