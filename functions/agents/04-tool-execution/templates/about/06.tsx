export default function About() {
  const values = [
    { title: "{{VALUE_1_TITLE}}", text: "{{VALUE_1_TEXT}}" },
    { title: "{{VALUE_2_TITLE}}", text: "{{VALUE_2_TEXT}}" },
    { title: "{{VALUE_3_TITLE}}", text: "{{VALUE_3_TEXT}}" },
    { title: "{{VALUE_4_TITLE}}", text: "{{VALUE_4_TEXT}}" },
    { title: "{{VALUE_5_TITLE}}", text: "{{VALUE_5_TEXT}}" },
  ].filter((value) => value.title && value.title.trim());

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-display font-bold tracking-[-0.02em] text-foreground md:text-4xl">
            {{HEADING}}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            {{BODY_PARAGRAPH_1}}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {{BODY_PARAGRAPH_2}}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {values.map((value, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-card p-6 text-card-foreground"
            >
              <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {value.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
