import { Quote } from "lucide-react";

export default function Testimonials() {
  const quotes = [
    { text: "{{QUOTE_1_TEXT}}", name: "{{QUOTE_1_NAME}}", role: "{{QUOTE_1_ROLE}}", avatar: "{{QUOTE_1_AVATAR_URL}}" },
    { text: "{{QUOTE_2_TEXT}}", name: "{{QUOTE_2_NAME}}", role: "{{QUOTE_2_ROLE}}", avatar: "{{QUOTE_2_AVATAR_URL}}" },
    { text: "{{QUOTE_3_TEXT}}", name: "{{QUOTE_3_NAME}}", role: "{{QUOTE_3_ROLE}}", avatar: "{{QUOTE_3_AVATAR_URL}}" },
    { text: "{{QUOTE_4_TEXT}}", name: "{{QUOTE_4_NAME}}", role: "{{QUOTE_4_ROLE}}", avatar: "{{QUOTE_4_AVATAR_URL}}" },
    { text: "{{QUOTE_5_TEXT}}", name: "{{QUOTE_5_NAME}}", role: "{{QUOTE_5_ROLE}}", avatar: "{{QUOTE_5_AVATAR_URL}}" },
    { text: "{{QUOTE_6_TEXT}}", name: "{{QUOTE_6_NAME}}", role: "{{QUOTE_6_ROLE}}", avatar: "{{QUOTE_6_AVATAR_URL}}" },
  ].filter((q) => q.text && q.text.trim());

  const featured = quotes[0];
  const rest = quotes.slice(1);
  if (!featured) return null;

  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center rounded-lg border border-border bg-card p-8 text-card-foreground shadow-sm sm:p-10">
            <Quote className="h-8 w-8 text-primary" aria-hidden="true" />
            <p className="mt-6 text-xl font-medium leading-relaxed text-card-foreground">
              {featured.text}
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={featured.avatar}
                alt={featured.name}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-card-foreground">
                  {featured.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {featured.role}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6">
            {rest.map((q) => (
              <div
                key={q.name}
                className="rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm"
              >
                <p className="text-sm leading-relaxed text-card-foreground">
                  {q.text}
                </p>
                <div className="mt-4 flex items-center gap-3">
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
      </div>
    </section>
  );
}
