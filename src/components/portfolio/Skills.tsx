import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "./SectionHeader";
import { skillGroups, interests } from "@/lib/portfolio-data";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader eyebrow="Skills & Interests" title="Tools and technologies I work with" />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <Card
              key={group.name}
              className="min-w-0 border-border p-5 transition-colors hover:border-brand/40 sm:p-8"
            >
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand">
                {group.name}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <Badge key={s} variant="secondary" className="font-normal">
                    {s}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 sm:mt-12">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Interests
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {interests.map((i) => (
              <Badge key={i} variant="outline" className="font-normal">
                {i}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
