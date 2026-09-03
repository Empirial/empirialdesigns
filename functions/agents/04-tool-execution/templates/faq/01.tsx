import { useState } from "react";
import { ChevronDown } from "lucide-react";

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
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <dl className="mt-12 divide-y divide-border border-y border-border">
          {items.map((item, i) => (
            <div key={i}>
              <dt>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="font-display text-base font-semibold text-foreground">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </dt>
              {open === i && (
                <dd className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
