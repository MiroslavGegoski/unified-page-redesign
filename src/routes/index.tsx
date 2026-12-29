import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/bonuses" });
  },
  head: () => ({
    meta: [
      { title: "NoHouse Casinos — Australian Casino Guides" },
      { name: "description", content: "Premium casino guides for Australian players." },
      { property: "og:title", content: "NoHouse Casinos — Australian Casino Guides" },
      { property: "og:description", content: "Premium casino guides for Australian players." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
