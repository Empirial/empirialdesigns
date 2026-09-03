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
      accent: false,
    },
    {
      name: "{{PLAN_2_NAME}}",
      price: "{{PLAN_2_PRICE}}",
      period: "{{PLAN_2_PERIOD}}",
      desc: "{{PLAN_2_DESC}}",
      features: ["{{PLAN_2_FEATURE_1}}", "{{PLAN_2_FEATURE_2}}", "{{PLAN_2_FEATURE_3}}", "{{PLAN_2_FEATURE_4}}"],
      cta: "{{PLAN_2_CTA_TEXT}}",
      href: "{{PLAN_2_CTA_HREF}}",
      accent: true,
    },
    {
      name: "{{PLAN_3_NAME}}",
      price: "{{PLAN_3_PRICE}}",
      period: "{{PLAN_3_PERIOD}}",
      desc: "{{PLAN_3_DESC}}",
      features: ["{{PLAN_3_FEATURE_1}}", "{{PLAN_3_FEATURE_2}}", "{{PLAN_3_FEATURE_3}}", "{{PLAN_3_FEATURE_4}}"],
      cta: "{{PLAN_3_CTA_TEXT}}",
      href: "{{PLAN_3_CTA_HREF}}",
      accent: false,
    },
  ];

  return (
    <section className="border-y-2 border-foreground bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
          {{SECTION_HEADING}}
        </h2>
        <p className="mt-6 max-w-xl border-l-2 border-foreground pl-4 text-sm font-medium leading-relaxed text-foreground">
          {{SECTION_SUBHEAD}}
        </p>

        <div className="mt-12 grid grid-cols-1 border-2 border-foreground sm:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`flex flex-col p-8 ${i > 0 ? "border-t-2 border-foreground sm:border-l-2 sm:border-t-0" : ""} ${plan.accent ? "bg-[#FFE100]" : "bg-background"}`}
            >
              <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-foreground">
                {plan.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-4xl font-extrabold tracking-tight text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm font-medium text-foreground">{plan.period}</span>
              </div>
              <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">
                {plan.desc}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.filter(Boolean).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm font-medium text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className="mt-8 inline-flex items-center justify-center border-2 border-foreground bg-foreground px-6 py-3 text-sm font-bold uppercase tracking-wide text-background transition-transform duration-100 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
