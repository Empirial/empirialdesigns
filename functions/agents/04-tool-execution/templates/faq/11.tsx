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
    <section className="border-y-2 border-foreground bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-6 max-w-xl border-l-2 border-foreground pl-4 text-sm font-medium leading-relaxed text-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <dl className="mt-12 grid grid-cols-1 border-2 border-foreground sm:grid-cols-2">
          {items.map((item, i) => (
            <div
              key={i}
              className={`p-8 ${i % 2 === 1 ? "sm:border-l-2 sm:border-foreground" : ""} ${i >= (items.length % 2 === 0 ? 2 : 1) ? "border-t-2 border-foreground" : ""}`}
            >
              <dt className="font-display text-base font-extrabold uppercase tracking-tight text-foreground">
                {item.q}
              </dt>
              <dd className="mt-3 text-sm font-medium leading-relaxed text-foreground">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
