import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { pages } from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/telegram")({
  head: () =>
    pageHead({
      title: pages.telegram.seoTitle,
      description: pages.telegram.seoDescription,
      path: pages.telegram.path,
    }),
  component: () => <ServiceView id="telegram" />,
});
