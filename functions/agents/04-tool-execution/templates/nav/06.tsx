export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="font-display text-xl font-bold tracking-[-0.01em] text-foreground">
          {{LOGO_TEXT}}
        </a>

        <a
          href="{{CTA_HREF}}"
          className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {{CTA_TEXT}}
        </a>
      </div>
    </header>
  );
}
