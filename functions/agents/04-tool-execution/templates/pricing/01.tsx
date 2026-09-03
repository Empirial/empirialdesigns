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
      featured: false,
    },
    {
      name: "{{PLAN_2_NAME}}",
      price: "{{PLAN_2_PRICE}}",
      period: "{{PLAN_2_PERIOD}}",
      desc: "{{PLAN_2_DESC}}",
      features: ["{{PLAN_2_FEATURE_1}}", "{{PLAN_2_FEATURE_2}}", "{{PLAN_2_FEATURE_3}}", "{{PLAN_2_FEATURE_4}}"],
      cta: "{{PLAN_2_CTA_TEXT}}",
      href: "{{PLAN_2_CTA_HREF}}",
      featured: true,
    },
    {
      name: "{{PLAN_3_NAME}}",
      price: "{{PLAN_3_PRICE}}",
      period: "{{PLAN_3_PERIOD}}",
      desc: "{{PLAN_3_DESC}}",
      features: ["{{PLAN_3_FEATURE_1}}", "{{PLAN_3_FEATURE_2}}", "{{PLAN_3_FEATURE_3}}", "{{PLAN_3_FEATURE_4}}"],
      cta: "{{PLAN_3_CTA_TEXT}}",
      href: "{{PLAN_3_CTA_HREF}}",
      featured: false,
    },
  ];

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-3 lg:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-lg border bg-card p-6 text-card-foreground sm:p-8 ${
                plan.featured
                  ? "border-primary shadow-lg lg:-my-2 lg:py-10"
                  : "border-border shadow-sm"
              }`}
            >
              {plan.featured && (
                <span className="mb-4 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-semibold text-card-foreground">
                {plan.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold tracking-[-0.02em] text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {plan.desc}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.filter(Boolean).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-card-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className={`mt-8 inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  plan.featured
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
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
