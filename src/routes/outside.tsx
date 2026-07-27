import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CircleDot,
  Crown,
  Goal,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { outsideInterests } from "@/lib/portfolio-data";

const iconMap: Record<string, LucideIcon> = {
  crown: Crown,
  "trending-up": TrendingUp,
  "circle-dot": CircleDot,
  target: Target,
  goal: Goal,
};

export const Route = createFileRoute("/outside")({
  head: () => ({
    meta: [
      { title: "Me outside academics — Nirajan Banjade" },
      {
        name: "description",
        content:
          "A look at Nirajan Banjade beyond code and coursework — chess, trading, table tennis, cricket, and football.",
      },
      { property: "og:title", content: "Me outside academics — Nirajan Banjade" },
      {
        property: "og:description",
        content:
          "Chess, trading, table tennis, cricket, football — the hobbies that keep me sharp outside of software.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OutsidePage,
});

function OutsidePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>

        <div className="fade-up mt-8 sm:mt-10">
          <div className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Outside academics
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight min-[380px]:text-4xl sm:text-5xl">
            Life beyond the terminal
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Code takes up most of my week, but these are the things that reset my head, sharpen my
            focus, and keep me competitive when I sit back down at the keyboard.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {outsideInterests.map((item) => {
            const Icon = iconMap[item.icon] ?? CircleDot;
            return (
              <Card
                key={item.name}
                className="group min-w-0 border-border p-5 transition-colors hover:border-brand/40 sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand transition-colors group-hover:bg-brand/15">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold">{item.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}
