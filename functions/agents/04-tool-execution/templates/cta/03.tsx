export default function CallToAction() {
  return (
    <section className="bg-accent/40 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {{EYEBROW}}
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
          {{HEADLINE}}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          {{SUBHEAD}}
        </p>
        <a
          href="{{CTA_HREF}}"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {{CTA_TEXT}}
        </a>
        <p className="mt-4 text-sm text-muted-foreground">{{SECONDARY_CTA_TEXT}}</p>
      </div>
    </section>
  );
}
