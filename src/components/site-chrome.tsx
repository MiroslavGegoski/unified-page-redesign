import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Spade } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/bonuses", label: "Bonuses" },
  { to: "/payments", label: "Payments" },
  { to: "/games", label: "Games" },
  { to: "/providers", label: "Providers" },
] as const;

function Brand() {
  return (
    <Link to="/bonuses" className="flex items-center gap-3" aria-label="NoHouse Casinos">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
        <Spade className="size-5 text-primary" strokeWidth={1.5} />
      </span>
      <span className="min-w-0 leading-none">
        <span className="block font-display text-2xl font-semibold tracking-tight text-foreground">
          NoHouse
        </span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.32em] text-primary">
          Casinos
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Button asChild size="sm" className="hidden rounded-full lg:inline-flex">
          <Link to="/bonuses">
            Explore bonuses
            <ArrowUpRight />
          </Link>
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border/70 bg-card lg:hidden"
              aria-label="Open navigation"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[86%] border-border/70 bg-background text-foreground sm:max-w-sm">
            <SheetHeader>
              <SheetTitle className="font-display text-2xl text-foreground">
                NoHouse Casinos
              </SheetTitle>
              <SheetDescription>Four practical guides for Australian players.</SheetDescription>
            </SheetHeader>
            <nav className="mt-8 grid gap-2" aria-label="Mobile navigation">
              {navigation.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <SheetClose asChild key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 font-display text-2xl transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-secondary",
                      )}
                    >
                      {item.label}
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </SheetClose>
                );
              })}
            </nav>
            <p className="absolute bottom-6 left-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              18+ · Play responsibly
            </p>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <Brand />
            <p className="mt-6 text-sm leading-7 text-muted-foreground">
              NoHouseCasinos.com does not provide any gambling services directly. Our site offers
              detailed reviews and information about online casinos and pokies. Some links on our
              website are affiliate links, and we may earn a commission at no additional cost to
              you. All content is intended for individuals aged 18 and over. Please gamble
              responsibly.
            </p>
          </div>
          <nav className="grid content-start gap-3 sm:grid-cols-2 lg:text-right" aria-label="Footer navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NoHouseCasinos.com · 18+ · Gamble responsibly</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.gambleaware.org/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              GambleAware
            </a>
            <a
              href="https://www.betblocker.org/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              BetBlocker
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
