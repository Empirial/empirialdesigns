export default function Gallery() {
  const images = [
    { src: "{{IMAGE_1_URL}}", alt: "{{IMAGE_1_ALT}}", tall: true },
    { src: "{{IMAGE_2_URL}}", alt: "{{IMAGE_2_ALT}}", tall: false },
    { src: "{{IMAGE_3_URL}}", alt: "{{IMAGE_3_ALT}}", tall: false },
    { src: "{{IMAGE_4_URL}}", alt: "{{IMAGE_4_ALT}}", tall: true },
    { src: "{{IMAGE_5_URL}}", alt: "{{IMAGE_5_ALT}}", tall: false },
    { src: "{{IMAGE_6_URL}}", alt: "{{IMAGE_6_ALT}}", tall: false },
  ].filter((image) => image.alt && image.alt.trim());

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {{SECTION_HEADING}}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {{SECTION_SUBHEAD}}
          </p>
        </div>

        <div className="mt-12 columns-2 gap-4 sm:mt-16 sm:columns-3 sm:gap-6 [&>*]:mb-4 sm:[&>*]:mb-6">
          {images.map((image, i) => (
            <img
              key={i}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className={`w-full rounded-lg border border-border object-cover ${image.tall ? "aspect-[3/4]" : "aspect-square"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
