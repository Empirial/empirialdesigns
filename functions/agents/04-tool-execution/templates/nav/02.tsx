import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <a href="/" className="font-display text-xl font-bold tracking-[-0.01em] text-foreground">
            {{LOGO_TEXT}}
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="{{NAV_LINK_1_HREF}}"
              className="text-sm font-medium text-foreground rounded-sm transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {{NAV_LINK_1_TEXT}}
            </a>
            <a
              href="{{NAV_LINK_2_HREF}}"
              className="text-sm font-medium text-foreground rounded-sm transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {{NAV_LINK_2_TEXT}}
            </a>
            {/* CTA rendered as the final link, distinguished with accent color instead of a separate button */}
            <a
              href="{{CTA_HREF}}"
              className="text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-80"
            >
              {{CTA_TEXT}}
            </a>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <nav className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            <a
              href="{{NAV_LINK_1_HREF}}"
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {{NAV_LINK_1_TEXT}}
            </a>
            <a
              href="{{NAV_LINK_2_HREF}}"
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {{NAV_LINK_2_TEXT}}
            </a>
            <a
              href="{{CTA_HREF}}"
              className="rounded-md px-3 py-2 text-sm font-semibold text-accent-foreground hover:bg-muted"
            >
              {{CTA_TEXT}}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
