import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "{{PLAN_1_NAME}}",
      price: "{{PLAN_1_PRICE}}",
      period: "{{PLAN_1_PERIOD}}",
      desc: "{{PLAN_1_DESC}}",
      features: ["{{PLAN_1_FEATURE_1}}", "{{PLAN_1_FEATURE_2}}", "{{PLAN_1_FEATURE_3}}", "{{PLAN_1_FEATURE_4}}"],
      cta: "{{PLAN_1_CTA_TEXT}}",
      href: "{{PLAN_1_CTA_HREF}}",
    },
    {
      name: "{{PLAN_2_NAME}}",
      price: "{{PLAN_2_PRICE}}",
      period: "{{PLAN_2_PERIOD}}",
      desc: "{{PLAN_2_DESC}}",
      features: ["{{PLAN_2_FEATURE_1}}", "{{PLAN_2_FEATURE_2}}", "{{PLAN_2_FEATURE_3}}", "{{PLAN_2_FEATURE_4}}"],
      cta: "{{PLAN_2_CTA_TEXT}}",
      href: "{{PLAN_2_CTA_HREF}}",
    },
    {
      name: "{{PLAN_3_NAME}}",
      price: "{{PLAN_3_PRICE}}",
      period: "{{PLAN_3_PERIOD}}",
      desc: "{{PLAN_3_DESC}}",
      features: ["{{PLAN_3_FEATURE_1}}", "{{PLAN_3_FEATURE_2}}", "{{PLAN_3_FEATURE_3}}", "{{PLAN_3_FEATURE_4}}"],
      cta: "{{PLAN_3_CTA_TEXT}}",
      href: "{{PLAN_3_CTA_HREF}}",
    },
  ];

  return (
    <section className="bg-muted/40 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className="flex flex-col bg-card p-6 text-card-foreground sm:p-8">
              <h3 className="font-display text-base font-semibold text-card-foreground">
                {plan.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{plan.desc}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.filter(Boolean).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-card-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className="mt-8 inline-flex items-center justify-center rounded-md border border-border bg-transparent px-6 py-2.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
