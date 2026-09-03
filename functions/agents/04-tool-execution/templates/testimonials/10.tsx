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

  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q) => (
            <div
              key={q.name}
              className="flex flex-col rounded-3xl border border-border/60 bg-[hsl(var(--card)/0.6)] p-7 backdrop-blur-xl"
            >
              <Quote className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-card-foreground">
                {q.text}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={q.avatar}
                  alt={q.name}
                  width={40}
                  height={40}
                  loading="lazy"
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
