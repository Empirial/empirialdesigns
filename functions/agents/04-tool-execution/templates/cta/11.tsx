export default function CallToAction() {
  return (
    <section className="border-y-2 border-foreground bg-[#FFE100] py-16 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-foreground sm:text-5xl">
            {{HEADLINE}}
          </h2>
          <p className="mt-4 max-w-xl border-l-2 border-foreground pl-4 text-sm font-medium leading-relaxed text-foreground">
            {{SUBHEAD}}
          </p>
        </div>
        <a
          href="{{CTA_HREF}}"
          className="inline-flex shrink-0 items-center justify-center border-2 border-foreground bg-foreground px-8 py-4 text-base font-bold uppercase tracking-wide text-background transition-transform duration-100 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {{CTA_TEXT}}
        </a>
      </div>
    </section>
  );
}
