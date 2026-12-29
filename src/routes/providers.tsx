import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/guide-page";
import { providersPage } from "@/lib/guide-content";

export const Route = createFileRoute("/providers")({
  head: () => ({
    meta: [
      { title: "Casino Software Providers | NoHouse Casinos" },
      { name: "description", content: providersPage.description },
      { property: "og:title", content: providersPage.title },
      { property: "og:description", content: providersPage.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProvidersPage,
});

function ProvidersPage() {
  return <GuidePage data={providersPage} />;
}
