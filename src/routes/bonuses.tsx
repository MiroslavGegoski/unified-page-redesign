import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/guide-page";
import { bonusesPage } from "@/lib/guide-content";

export const Route = createFileRoute("/bonuses")({
  head: () => ({
    meta: [
      { title: "Online Casino Bonuses | NoHouse Casinos" },
      { name: "description", content: bonusesPage.description },
      { property: "og:title", content: bonusesPage.title },
      { property: "og:description", content: bonusesPage.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BonusesPage,
});

function BonusesPage() {
  return <GuidePage data={bonusesPage} />;
}
