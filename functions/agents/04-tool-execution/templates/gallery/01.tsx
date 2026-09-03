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
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-3">
          {images.map((image, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-lg border border-border"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
