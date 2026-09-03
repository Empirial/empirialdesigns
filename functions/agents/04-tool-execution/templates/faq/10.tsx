import { useState } from "react";
import { Plus } from "lucide-react";

export default function Faq() {
  const items = [
    { q: "{{Q_1}}", a: "{{A_1}}" },
    { q: "{{Q_2}}", a: "{{A_2}}" },
    { q: "{{Q_3}}", a: "{{A_3}}" },
    { q: "{{Q_4}}", a: "{{A_4}}" },
    { q: "{{Q_5}}", a: "{{A_5}}" },
    { q: "{{Q_6}}", a: "{{A_6}}" },
  ].filter((item) => item.q);
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <div className="mt-14 space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-3xl border border-border/60 bg-[hsl(var(--card)/0.6)] px-6 backdrop-blur-xl"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="font-display text-base font-semibold tracking-[-0.01em] text-card-foreground">
                  {item.q}
                </span>
                <Plus
                  className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ease-out ${open === i ? "rotate-45" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {open === i && (
                <p className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
