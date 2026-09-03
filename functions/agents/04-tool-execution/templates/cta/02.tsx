export default function CallToAction() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-lg border border-border bg-card p-8 text-card-foreground shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-card-foreground sm:text-3xl">
              {{HEADLINE}}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {{SUBHEAD}}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a
              href="{{CTA_HREF}}"
              className="inline-flex items-center justify-center rounded-md bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {{CTA_TEXT}}
            </a>
            <a
              href="{{SECONDARY_CTA_HREF}}"
              className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-foreground transition-opacity duration-150 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {{SECONDARY_CTA_TEXT}}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
