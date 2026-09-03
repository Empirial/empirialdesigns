import { useState } from "react";
import { Menu, X, Mail, Phone } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="w-full bg-secondary text-secondary-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:{{EMAIL}}`}
              className="hidden items-center gap-1.5 transition-opacity hover:opacity-80 sm:flex"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {{EMAIL}}
            </a>
            <a
              href={`tel:{{PHONE}}`}
              className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {{PHONE}}
            </a>
          </div>
        </div>
      </div>

      <div className="w-full border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="font-display text-xl font-bold tracking-[-0.01em] text-foreground">
            {{LOGO_TEXT}}
          </a>

          <nav className="hidden items-center gap-8 md:flex">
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
            <a
              href="{{NAV_LINK_3_HREF}}"
              className="text-sm font-medium text-foreground rounded-sm transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {{NAV_LINK_3_TEXT}}
            </a>
            <a
              href="{{CTA_HREF}}"
              className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {{CTA_TEXT}}
            </a>
          </nav>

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
                href="{{NAV_LINK_3_HREF}}"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {{NAV_LINK_3_TEXT}}
              </a>
              <a
                href="{{CTA_HREF}}"
                className="mt-2 rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground"
              >
                {{CTA_TEXT}}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
