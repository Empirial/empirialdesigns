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
    <section className="bg-background py-24">
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="text-2xl font-medium tracking-[-0.01em] text-foreground">
          {{SECTION_HEADING}}
        </h2>

        <div className="mt-10 divide-y divide-border border-t border-border">
          {quotes.map((q) => (
            <div key={q.name} className="py-8">
              <p className="text-base leading-[1.75] text-foreground">{q.text}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                {q.name} &middot; {q.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
