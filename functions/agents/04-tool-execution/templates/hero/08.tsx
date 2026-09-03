export default function Hero() {
  return (
    <section
      className="relative flex min-h-[32rem] items-center bg-cover bg-center px-4 py-20 sm:min-h-[36rem] lg:min-h-[40rem]"
      style={{ backgroundImage: `url({{IMAGE_URL}})` }}
      role="img"
      aria-label="{{IMAGE_ALT}}"
    >
      <div className="absolute inset-0 bg-background/40" />
      <div className="relative z-10 mx-auto w-full max-w-md rounded-lg border border-border bg-card p-8 text-card-foreground shadow-lg sm:p-10">
        <h1 className="text-3xl font-display font-bold tracking-[-0.02em] sm:text-4xl">
          {{HEADLINE}}
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          {{SUBHEADING}}
        </p>
        <a
          href="{{CTA_HREF}}"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {{CTA_TEXT}}
        </a>
      </div>
    </section>
  );
}
