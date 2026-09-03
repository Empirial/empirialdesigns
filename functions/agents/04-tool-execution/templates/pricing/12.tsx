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
    <section className="bg-background py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-foreground">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <div className="mt-12 divide-y divide-border border-t border-border">
          {plans.map((plan) => (
            <div key={plan.name} className="py-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-medium text-foreground">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-xl font-medium tracking-[-0.01em] text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">{plan.period}</span>
                </div>
              </div>
              <p className="mt-2 text-[15px] leading-[1.7] text-muted-foreground">
                {plan.desc}
              </p>
              <ul className="mt-4 space-y-2">
                {plan.features.filter(Boolean).map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-foreground transition-opacity duration-150 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:opacity-90"
              >
                {plan.cta}
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
