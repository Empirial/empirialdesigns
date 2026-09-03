export default function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="flex flex-col items-start text-left">
          <h1 className="text-4xl font-display font-bold tracking-[-0.02em] text-foreground sm:text-5xl">
            {{HEADLINE}}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            {{SUBHEADING}}
          </p>
          <a
            href="{{CTA_HREF}}"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {{CTA_TEXT}}
          </a>
        </div>
        <div className="order-first lg:order-last">
          <img
            src="{{IMAGE_URL}}"
            alt="{{IMAGE_ALT}}"
            className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
          />
        </div>
      </div>
    </section>
  );
}
