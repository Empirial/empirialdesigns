export default function Hero() {
  return (
    <section
      className="relative flex min-h-[32rem] items-center justify-center bg-cover bg-center sm:min-h-[36rem] lg:min-h-[44rem]"
      style={{ backgroundImage: `url({{IMAGE_URL}})` }}
      role="img"
      aria-label="{{IMAGE_ALT}}"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center">
        <h1 className="text-4xl font-display font-bold tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl">
          {{HEADLINE}}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
          {{SUBHEADING}}
        </p>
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
