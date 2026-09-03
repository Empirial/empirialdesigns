export default function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:py-24 lg:py-28">
        <h1 className="max-w-3xl text-4xl font-display font-bold tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl">
          {{HEADLINE}}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          {{SUBHEADING}}
        </p>
        <img
          src="{{IMAGE_URL}}"
          alt="{{IMAGE_ALT}}"
          className="mt-10 aspect-video w-full rounded-lg border border-border object-cover"
        />
        <a
          href="{{CTA_HREF}}"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {{CTA_TEXT}}
        </a>
      </div>
    </section>
  );
}
