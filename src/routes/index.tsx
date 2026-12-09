import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Syeda Amna Arslan — Cyber Security Portfolio" },
      { name: "description", content: "First-semester BS Cyber Security student. Projects: ShadowTrace and Vaultify." },
      { property: "og:title", content: "Syeda Amna Arslan — Cyber Security Portfolio" },
      { property: "og:description", content: "First-semester BS Cyber Security student. Projects: ShadowTrace and Vaultify." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
