import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { casinoOffers } from "@/lib/casino-offers";

export function CasinoOffers() {
  const [showAll, setShowAll] = useState(false);
  const visibleOffers = showAll ? casinoOffers : casinoOffers.slice(0, 6);

  return (
    <>
      <div id="casino-offers" className="grid gap-4">
        {visibleOffers.map((offer, index) => (
          <article
            key={offer.reviewUrl}
            className="group grid grid-cols-[32px_64px_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border/70 bg-card/70 p-5 transition-colors hover:border-primary/40 sm:grid-cols-[40px_80px_minmax(0,1fr)] lg:grid-cols-[40px_80px_minmax(160px,0.8fr)_minmax(0,1.2fr)_auto] lg:p-6"
          >
            <span className="font-display text-2xl text-primary/60">
              {String(index + 1).padStart(2, "0")}
            </span>
            <img
              src={offer.image}
              alt={`${offer.name} logo`}
              loading="lazy"
              className="size-16 rounded-xl border border-border/60 bg-background object-cover sm:size-20"
            />
            <div className="min-w-0">
              <h3 className="font-display text-xl font-semibold leading-tight text-foreground sm:text-2xl">
                {offer.name}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Casino review
              </p>
            </div>
            <p className="col-span-3 font-display text-2xl font-semibold leading-tight text-foreground lg:col-span-1">
              {offer.bonus}
            </p>
            <div className="col-span-3 flex flex-wrap gap-2 lg:col-span-1 lg:justify-end">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="flex-1 rounded-full border-border/70 bg-background text-muted-foreground hover:bg-secondary hover:text-foreground sm:flex-none"
              >
                <a
                  href={offer.reviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Read the ${offer.name} review`}
                >
                  Read review
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                className="flex-1 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 sm:flex-none"
              >
                <a
                  href={offer.playUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Play now at ${offer.name}`}
                >
                  Play now
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Button
          variant="outline"
          size="lg"
          onClick={() => setShowAll((current) => !current)}
          aria-expanded={showAll}
          aria-controls="casino-offers"
          className="rounded-full border-primary/30 bg-card px-6 text-foreground hover:bg-primary/10 hover:text-primary"
        >
          {showAll ? (
            <>
              Show fewer offers
              <ChevronUp />
            </>
          ) : (
            <>
              Show all {casinoOffers.length} offers
              <ChevronDown />
            </>
          )}
        </Button>
      </div>
    </>
  );
}
