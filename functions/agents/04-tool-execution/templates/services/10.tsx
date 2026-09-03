import { Circle } from "lucide-react";
/* @lucide-icons: SERVICE_1_ICON SERVICE_2_ICON SERVICE_3_ICON SERVICE_4_ICON SERVICE_5_ICON SERVICE_6_ICON */

export default function Services() {
  const services = [
    { title: "{{SERVICE_1_TITLE}}", description: "{{SERVICE_1_DESC}}", Icon: SERVICE_1_ICON },
    { title: "{{SERVICE_2_TITLE}}", description: "{{SERVICE_2_DESC}}", Icon: SERVICE_2_ICON },
    { title: "{{SERVICE_3_TITLE}}", description: "{{SERVICE_3_DESC}}", Icon: SERVICE_3_ICON },
    { title: "{{SERVICE_4_TITLE}}", description: "{{SERVICE_4_DESC}}", Icon: SERVICE_4_ICON },
    { title: "{{SERVICE_5_TITLE}}", description: "{{SERVICE_5_DESC}}", Icon: SERVICE_5_ICON },
    { title: "{{SERVICE_6_TITLE}}", description: "{{SERVICE_6_DESC}}", Icon: SERVICE_6_ICON },
  ].filter((s) => s.title && s.title.trim());

  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-balance text-center text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
          {{SECTION_HEADING}}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, Icon }) => {
            return (
              <div
                key={title}
                className="group rounded-3xl border border-border/60 bg-[hsl(var(--card)/0.6)] p-8 backdrop-blur-xl transition-transform duration-200 ease-out hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary">
                  <Icon className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-[-0.01em] text-card-foreground">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
