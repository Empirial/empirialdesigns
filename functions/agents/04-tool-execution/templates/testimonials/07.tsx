import { Play } from "lucide-react";

export default function Testimonials() {
  const quotes = [
    { name: "{{QUOTE_1_NAME}}", role: "{{QUOTE_1_ROLE}}" },
    { name: "{{QUOTE_2_NAME}}", role: "{{QUOTE_2_ROLE}}" },
    { name: "{{QUOTE_3_NAME}}", role: "{{QUOTE_3_ROLE}}" },
    { name: "{{QUOTE_4_NAME}}", role: "{{QUOTE_4_ROLE}}" },
    { name: "{{QUOTE_5_NAME}}", role: "{{QUOTE_5_ROLE}}" },
    { name: "{{QUOTE_6_NAME}}", role: "{{QUOTE_6_ROLE}}" },
  ].filter((q) => q.name && q.name.trim());

  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-display font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q) => (
            <div
              key={q.name}
              className="flex flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm"
            >
              <div className="relative flex aspect-video items-center justify-center bg-muted">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Play className="h-6 w-6" fill="currentColor" aria-hidden="true" />
                </span>
              </div>
              <div className="p-5">
                <p className="text-sm font-semibold text-card-foreground">
                  {q.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {q.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
