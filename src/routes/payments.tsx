import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/guide-page";
import { paymentsPage } from "@/lib/guide-content";

export const Route = createFileRoute("/payments")({
  head: () => ({
    meta: [
      { title: "Casino Payment Methods | NoHouse Casinos" },
      { name: "description", content: paymentsPage.description },
      { property: "og:title", content: paymentsPage.title },
      { property: "og:description", content: paymentsPage.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PaymentsPage,
});

function PaymentsPage() {
  return <GuidePage data={paymentsPage} />;
}
