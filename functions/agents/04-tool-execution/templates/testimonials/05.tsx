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

  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {featured && (
          <div className="mx-auto max-w-2xl text-center">
            <Quote className="mx-auto h-9 w-9 text-primary" aria-hidden="true" />
            <blockquote className="mt-6">
              <p className="text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                {featured.text}
              </p>
            </blockquote>
            <div className="mt-8 flex flex-col items-center gap-3">
              <img
                src={featured.avatar}
                alt={featured.name}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {featured.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {featured.role}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
