export default function Faq() {
  const items = [
    { q: "{{Q_1}}", a: "{{A_1}}" },
    { q: "{{Q_2}}", a: "{{A_2}}" },
    { q: "{{Q_3}}", a: "{{A_3}}" },
    { q: "{{Q_4}}", a: "{{A_4}}" },
    { q: "{{Q_5}}", a: "{{A_5}}" },
    { q: "{{Q_6}}", a: "{{A_6}}" },
  ].filter((item) => item.q);

  return (
    <section className="bg-muted/40 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:mt-16 sm:grid-cols-2">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm"
            >
              <dt className="font-display text-base font-semibold text-card-foreground">
                {item.q}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
