import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTheme } from "../lib/theme";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    // A hairline across the full width under the header (and under the menu
    // when it is open on a phone), so the header reads apart from the page.
    // Half a pixel draws a single device pixel on high-density screens.
    <div className="border-b-[0.5px] border-border">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.28em] text-muted-foreground md:py-5">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-serif text-sm normal-case tracking-normal text-foreground italic"
        >
          HOURGLASS<span className="text-muted-foreground">.</span>
        </Link>

        {/* Desktop nav. Set a little tighter below 1024px, so on a 768px tablet
            it keeps clear of the logo and the theme switch. */}
        <nav className="hidden items-center gap-6 tracking-[0.22em] md:flex lg:gap-10 lg:tracking-[0.28em]">
          <Link to="/weeks" className="transition hover:text-foreground [&.active]:text-foreground">
            Weeks
          </Link>
          <Link
            to="/calculator"
            className="transition hover:text-foreground [&.active]:text-foreground"
          >
            Calculator
          </Link>
          <Link
            to="/philosophy"
            className="transition hover:text-foreground [&.active]:text-foreground"
          >
            Philosophy
          </Link>
          <Link to="/about" className="transition hover:text-foreground [&.active]:text-foreground">
            About
          </Link>
          <Link
            to="/journal"
            className="transition hover:text-foreground [&.active]:text-foreground"
          >
            Journal
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <div className="flex items-center gap-1 border border-border">
            <button
              onClick={() => setTheme("light")}
              aria-label="Light mode"
              className={`px-3 py-1.5 text-[10px] tracking-[0.28em] transition ${
                theme === "light"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              aria-label="Dark mode"
              className={`px-3 py-1.5 text-[10px] tracking-[0.28em] transition ${
                theme === "dark"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Dark
            </button>
          </div>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex flex-col justify-center gap-[5px] md:hidden"
          >
            <span
              className={`block h-px w-5 bg-foreground transition-transform duration-200 origin-center ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-foreground transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-foreground transition-transform duration-200 origin-center ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t-[0.5px] border-border md:hidden">
          <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col gap-7">
            <Link
              to="/weeks"
              onClick={() => setOpen(false)}
              className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground transition hover:text-foreground [&.active]:text-foreground"
            >
              Weeks
            </Link>
            <Link
              to="/calculator"
              onClick={() => setOpen(false)}
              className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground transition hover:text-foreground [&.active]:text-foreground"
            >
              Calculator
            </Link>
            <Link
              to="/philosophy"
              onClick={() => setOpen(false)}
              className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground transition hover:text-foreground [&.active]:text-foreground"
            >
              Philosophy
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground transition hover:text-foreground [&.active]:text-foreground"
            >
              About
            </Link>
            <Link
              to="/journal"
              onClick={() => setOpen(false)}
              className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground transition hover:text-foreground [&.active]:text-foreground"
            >
              Journal
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
