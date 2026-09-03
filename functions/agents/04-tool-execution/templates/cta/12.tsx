export default function CallToAction() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-2xl px-6">
        <div className="border-t border-border pt-12">
          <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
            {{HEADLINE}}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
            {{SUBHEAD}}
          </p>
          <a
            href="{{CTA_HREF}}"
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-foreground transition-opacity duration-150 hover:opacity-70 active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {{CTA_TEXT}}
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
