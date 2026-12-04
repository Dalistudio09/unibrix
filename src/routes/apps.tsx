import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { pages } from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/apps")({
  head: () =>
    pageHead({
      title: pages.apps.seoTitle,
      description: pages.apps.seoDescription,
      path: pages.apps.path,
    }),
  component: () => <ServiceView id="apps" />,
});
