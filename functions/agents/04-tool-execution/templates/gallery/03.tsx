export default function Gallery() {
  const images = [
    { src: "{{IMAGE_1_URL}}", alt: "{{IMAGE_1_ALT}}" },
    { src: "{{IMAGE_2_URL}}", alt: "{{IMAGE_2_ALT}}" },
    { src: "{{IMAGE_3_URL}}", alt: "{{IMAGE_3_ALT}}" },
    { src: "{{IMAGE_4_URL}}", alt: "{{IMAGE_4_ALT}}" },
    { src: "{{IMAGE_5_URL}}", alt: "{{IMAGE_5_ALT}}" },
    { src: "{{IMAGE_6_URL}}", alt: "{{IMAGE_6_ALT}}" },
  ].filter((image) => image.alt && image.alt.trim());

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              {{SECTION_HEADING}}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {{SECTION_SUBHEAD}}
            </p>
          </div>
          <a
            href="{{CTA_HREF}}"
            className="inline-flex items-center gap-1 rounded-sm border-b border-foreground pb-0.5 text-sm font-medium text-foreground transition-opacity duration-150 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {{CTA_TEXT}}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:mt-16 sm:gap-6">
          {images.map((image, i) => (
            <img
              key={i}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="aspect-[4/3] w-72 shrink-0 snap-start rounded-lg border border-border object-cover sm:w-96"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
