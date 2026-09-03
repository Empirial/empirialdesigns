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
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-display font-bold tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
          {{SECTION_HEADING}}
        </h2>

        <div className="mt-12 flex flex-col divide-y divide-border rounded-lg border border-border bg-card sm:mt-16">
          {services.map(({ title, description, Icon }) => {
            return (
              <div key={title} className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6 text-primary-foreground sm:h-7 sm:w-7" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground sm:text-xl">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
