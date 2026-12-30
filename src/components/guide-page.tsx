import {
  ArrowUpRight,
  CreditCard,
  Dices,
  Gift,
  Layers3,
  Lightbulb,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { GuideTools } from "@/components/guide-tools";
import { CasinoOffers } from "@/components/casino-offers";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { casinoOffers } from "@/lib/casino-offers";
import type { GuidePageData, GuideSection } from "@/lib/guide-content";

const pageIcons: Record<GuidePageData["icon"], LucideIcon> = {
  gift: Gift,
  payments: CreditCard,
  games: Dices,
  providers: Layers3,
};

export function GuidePage({ data }: { data: GuidePageData }) {
  const Icon = pageIcons[data.icon];
  const tableOfContents = [
    { id: "interactive-tool", label: "Interactive guide" },
    { id: "top-offers", label: "Top offers" },
    ...data.sections.map((section) => ({ id: section.id, label: section.title })),
    { id: "faqs", label: "FAQs" },
  ];

  return (
    <main>
      <section className="hero-surface relative overflow-hidden border-b border-border/60">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
            <div className="min-w-0">
              <div className="mb-8 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                <span>Guides</span>
                <span className="text-primary">/</span>
                <span className="text-foreground">{data.title}</span>
              </div>
              <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
                <Icon className="size-4" />
                {data.eyebrow}
              </div>
              <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-7xl">
                {data.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                {data.intro}
              </p>
              <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-border/60 pt-6">
                <div>
                  <dd className="font-display text-3xl text-primary">{casinoOffers.length}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Casino offers
                  </dt>
                </div>
                <div>
                  <dd className="font-display text-3xl text-primary">{data.sections.length}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Guide topics
                  </dt>
                </div>
                <div>
                  <dd className="font-display text-3xl text-primary">{data.faqs.length}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    FAQs
                  </dt>
                </div>
              </dl>
            </div>
            <div
              className="relative hidden min-h-80 items-center justify-center lg:flex"
              aria-hidden="true"
            >
              <div className="absolute size-72 rounded-full border border-primary/20" />
              <div className="absolute size-56 rounded-full border border-primary/30" />
              <div className="flex size-40 items-center justify-center rounded-full border border-primary/40 bg-primary/10 shadow-[0_0_80px_color-mix(in_oklab,var(--primary)_18%,transparent)]">
                <Icon className="size-16 text-primary" strokeWidth={1} />
              </div>
              <span className="absolute bottom-0 right-0 font-display text-8xl leading-none text-primary/15">
                {data.pageNumber}
              </span>
            </div>
          </div>
        </div>
      </section>

      <GuideTools key={data.icon} kind={data.icon} />

      <section id="top-offers" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 grid gap-4 sm:flex sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
              Curated selection
            </p>
            <h2 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              {data.offerTitle}
            </h2>
          </div>
          <p className="shrink-0 text-sm text-muted-foreground">{casinoOffers.length} offers to compare</p>
        </div>
        <CasinoOffers />
      </section>

      <div className="border-t border-border/60 bg-card/20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8 lg:py-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-primary">
              On this page
            </p>
            <nav className="flex flex-wrap gap-2 lg:grid" aria-label="On this page">
              {tableOfContents.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full border border-border/70 px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary lg:rounded-lg lg:border-0 lg:px-3"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
          <div className="min-w-0">
            {data.sections.map((section) => (
              <GuideSectionView key={section.id} section={section} />
            ))}

            <section id="faqs" className="scroll-mt-28 py-12">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-primary">
                Need to know
              </p>
              <h2 className="font-display text-4xl font-semibold text-foreground">FAQs</h2>
              <Accordion type="single" collapsible className="mt-6">
                {data.faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${index}`}
                    className="border-border/70"
                  >
                    <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:text-primary hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base leading-7 text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            <section
              className="mt-4 rounded-2xl border border-border/70 bg-secondary/30 p-6"
              aria-labelledby="author-title"
            >
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 sm:flex sm:items-start">
                <img
                  src="https://nohousecasinos.com/wp-content/uploads/2026/03/cropped-Monika-P.webp"
                  alt="Monika Poposka"
                  loading="lazy"
                  className="size-16 shrink-0 rounded-full border border-primary/30 object-cover"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Written by</p>
                  <h3 id="author-title" className="mt-1 font-display text-3xl font-semibold text-foreground">
                    Monika Poposka
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">Last updated: March 21, 2026</p>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">
                    Monika Poposka is an iGaming content writer with years of experience exploring
                    online casinos, games, and betting trends.
                  </p>
                  <a
                    href="https://nohousecasinos.com/author/monika-p/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-foreground"
                  >
                    More about the author
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

function GuideSectionView({ section }: { section: GuideSection }) {
  return (
    <section id={section.id} className="scroll-mt-28 border-b border-border/60 py-12 first:pt-0 last:border-b-0">
      <h2 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
        {section.title}
      </h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mt-5 text-base leading-8 text-muted-foreground">
          {paragraph}
        </p>
      ))}

      {section.formula ? (
        <div className="mt-8 rounded-2xl border border-primary/30 bg-primary/10 p-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">The formula</p>
          <p className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
            {section.formula}
          </p>
        </div>
      ) : null}

      {section.bullets ? (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {section.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/50 p-4 text-sm leading-6 text-foreground"
            >
              <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}

      {section.items ? (
        section.layout === "steps" ? (
          <ol className="mt-8 grid gap-4">
            {section.items.map((item, index) => (
              <li
                key={item.title}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border/70 bg-background/50 p-5"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 font-display text-lg text-primary">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold text-foreground">{item.title}</h3>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-2 text-sm leading-7 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {section.items.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-border/70 bg-background/50 p-6 transition-colors hover:border-primary/30"
              >
                {item.image ? (
                  <div className="mb-5 flex h-16 items-center">
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      loading="lazy"
                      className="max-h-16 w-auto max-w-40 object-contain"
                    />
                  </div>
                ) : null}
                <h3 className="font-display text-2xl font-semibold text-foreground">{item.title}</h3>
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm leading-7 text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>
        )
      ) : null}

      {section.note ? (
        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-primary/30 bg-primary/10 p-5">
          <Lightbulb className="mt-1 size-5 shrink-0 text-primary" />
          <p className="text-sm font-medium leading-7 text-foreground">{section.note}</p>
        </div>
      ) : null}
    </section>
  );
}
