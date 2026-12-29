import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/guide-page";
import { gamesPage } from "@/lib/guide-content";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Online Casino Games | NoHouse Casinos" },
      { name: "description", content: gamesPage.description },
      { property: "og:title", content: gamesPage.title },
      { property: "og:description", content: gamesPage.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GamesPage,
});

function GamesPage() {
  return <GuidePage data={gamesPage} />;
}
