import { createFileRoute } from "@tanstack/react-router";
import { ServiceView } from "@/components/service-view";
import { pages } from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/websites")({
  head: () =>
    pageHead({
      title: pages.websites.seoTitle,
      description: pages.websites.seoDescription,
      path: pages.websites.path,
    }),
  component: () => <ServiceView id="websites" />,
});
