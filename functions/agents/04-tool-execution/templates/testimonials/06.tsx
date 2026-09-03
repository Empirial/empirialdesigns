export default function Testimonials() {
  const quotes = [
    { text: "{{QUOTE_1_TEXT}}", name: "{{QUOTE_1_NAME}}", role: "{{QUOTE_1_ROLE}}", avatar: "{{QUOTE_1_AVATAR_URL}}" },
    { text: "{{QUOTE_2_TEXT}}", name: "{{QUOTE_2_NAME}}", role: "{{QUOTE_2_ROLE}}", avatar: "{{QUOTE_2_AVATAR_URL}}" },
    { text: "{{QUOTE_3_TEXT}}", name: "{{QUOTE_3_NAME}}", role: "{{QUOTE_3_ROLE}}", avatar: "{{QUOTE_3_AVATAR_URL}}" },
    { text: "{{QUOTE_4_TEXT}}", name: "{{QUOTE_4_NAME}}", role: "{{QUOTE_4_ROLE}}", avatar: "{{QUOTE_4_AVATAR_URL}}" },
    { text: "{{QUOTE_5_TEXT}}", name: "{{QUOTE_5_NAME}}", role: "{{QUOTE_5_ROLE}}", avatar: "{{QUOTE_5_AVATAR_URL}}" },
    { text: "{{QUOTE_6_TEXT}}", name: "{{QUOTE_6_NAME}}", role: "{{QUOTE_6_ROLE}}", avatar: "{{QUOTE_6_AVATAR_URL}}" },
  ].filter((q) => q.text && q.text.trim());

  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
          <div>
            <p className="text-4xl font-display font-bold tracking-[-0.02em] text-primary">
              {"{{STAT_1_NUMBER}}"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {"{{STAT_1_LABEL}}"}
            </p>
          </div>
          <div>
            <p className="text-4xl font-display font-bold tracking-[-0.02em] text-primary">
              {"{{STAT_2_NUMBER}}"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {"{{STAT_2_LABEL}}"}
            </p>
          </div>
          <div>
            <p className="text-4xl font-display font-bold tracking-[-0.02em] text-primary">
              {"{{STAT_3_NUMBER}}"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {"{{STAT_3_LABEL}}"}
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {quotes.map((q) => (
            <div
              key={q.name}
              className="rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm"
            >
              <p className="text-sm leading-relaxed text-card-foreground">
                {q.text}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={q.avatar}
                  alt={q.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-card-foreground">
                    {q.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {q.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
