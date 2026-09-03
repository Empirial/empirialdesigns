export default function CallToAction() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="rounded-3xl border border-border/60 bg-[hsl(var(--card)/0.6)] px-6 py-16 text-center backdrop-blur-xl sm:px-12">
          <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-semibold tracking-[-0.02em] text-card-foreground sm:text-4xl">
            {{HEADLINE}}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {{SUBHEAD}}
          </p>
          <a
            href="{{CTA_HREF}}"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-lg transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {{CTA_TEXT}}
          </a>
        </div>
      </div>
    </section>
  );
}
