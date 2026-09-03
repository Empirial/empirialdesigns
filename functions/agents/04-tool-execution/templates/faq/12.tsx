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
    <section className="bg-background py-24">
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-foreground">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <dl className="mt-12 divide-y divide-border border-t border-border">
          {items.map((item, i) => (
            <div key={i} className="py-8">
              <dt className="font-display text-base font-medium text-foreground">
                {item.q}
              </dt>
              <dd className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
