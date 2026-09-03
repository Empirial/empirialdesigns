export default function CallToAction() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
            {{HEADLINE}}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            {{SUBHEAD}}
          </p>
          <a
            href="{{CTA_HREF}}"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-background px-8 py-3 text-base font-semibold text-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            {{CTA_TEXT}}
          </a>
        </div>
      </div>
    </section>
  );
}
