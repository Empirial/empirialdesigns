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
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
          {{SECTION_HEADING}}
        </h2>

        <div className="mt-12 grid grid-cols-1 border-2 border-foreground sm:grid-cols-3">
          {services.map(({ title, description, Icon }, i) => {
            return (
              <div
                key={title}
                className={`flex flex-col items-start p-8 ${i > 0 ? "border-t-2 border-foreground sm:border-l-2 sm:border-t-0" : ""} ${i >= 3 ? "sm:border-t-2" : ""} ${i === 3 ? "sm:border-l-0" : ""}`}
              >
                <Icon className="h-8 w-8 text-foreground" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-extrabold uppercase tracking-tight text-foreground">{title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
