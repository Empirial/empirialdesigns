export default function Services() {
  const services = [
    { title: "{{SERVICE_1_TITLE}}", description: "{{SERVICE_1_DESC}}", price: "{{SERVICE_1_PRICE}}", ctaText: "{{SERVICE_1_CTA_TEXT}}" },
    { title: "{{SERVICE_2_TITLE}}", description: "{{SERVICE_2_DESC}}", price: "{{SERVICE_2_PRICE}}", ctaText: "{{SERVICE_2_CTA_TEXT}}" },
    { title: "{{SERVICE_3_TITLE}}", description: "{{SERVICE_3_DESC}}", price: "{{SERVICE_3_PRICE}}", ctaText: "{{SERVICE_3_CTA_TEXT}}" },
    { title: "{{SERVICE_4_TITLE}}", description: "{{SERVICE_4_DESC}}", price: "{{SERVICE_4_PRICE}}", ctaText: "{{SERVICE_4_CTA_TEXT}}" },
    { title: "{{SERVICE_5_TITLE}}", description: "{{SERVICE_5_DESC}}", price: "{{SERVICE_5_PRICE}}", ctaText: "{{SERVICE_5_CTA_TEXT}}" },
    { title: "{{SERVICE_6_TITLE}}", description: "{{SERVICE_6_DESC}}", price: "{{SERVICE_6_PRICE}}", ctaText: "{{SERVICE_6_CTA_TEXT}}" },
  ].filter((s) => s.title && s.title.trim());

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-display font-bold tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
          {{SECTION_HEADING}}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {services.map(({ title, description, price, ctaText }) => (
            <div
              key={title}
              className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
              <p className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">{price}</p>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">{description}</p>
              <button
                type="button"
                className="mt-8 w-full rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity duration-200 hover:opacity-90 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {ctaText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
