export default function Testimonials() {
  const quotes = [
    { text: "{{QUOTE_1_TEXT}}", name: "{{QUOTE_1_NAME}}", role: "{{QUOTE_1_ROLE}}" },
    { text: "{{QUOTE_2_TEXT}}", name: "{{QUOTE_2_NAME}}", role: "{{QUOTE_2_ROLE}}" },
    { text: "{{QUOTE_3_TEXT}}", name: "{{QUOTE_3_NAME}}", role: "{{QUOTE_3_ROLE}}" },
    { text: "{{QUOTE_4_TEXT}}", name: "{{QUOTE_4_NAME}}", role: "{{QUOTE_4_ROLE}}" },
    { text: "{{QUOTE_5_TEXT}}", name: "{{QUOTE_5_NAME}}", role: "{{QUOTE_5_ROLE}}" },
    { text: "{{QUOTE_6_TEXT}}", name: "{{QUOTE_6_NAME}}", role: "{{QUOTE_6_ROLE}}" },
  ].filter((q) => q.text && q.text.trim());

  return (
    <section className="border-y-2 border-foreground bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
          {{SECTION_HEADING}}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <div
              key={q.name}
              className={`border-2 border-foreground p-6 ${i % 3 === 1 ? "bg-[#FFE100]" : "bg-background"}`}
            >
              <p className="text-lg font-bold leading-snug text-foreground">
                &ldquo;{q.text}&rdquo;
              </p>
              <p className="mt-6 text-sm font-bold uppercase tracking-wide text-foreground">
                {q.name}
              </p>
              <p
                className={`text-xs font-medium uppercase tracking-wide ${i % 3 === 1 ? "text-foreground/70" : "text-muted-foreground"}`}
              >
                {q.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
