import { Award, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "./SectionHeader";
import { education } from "@/lib/portfolio-data";

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader eyebrow="Education" title="Studying Computer Science at Texas State" />

        <Card className="overflow-hidden border-border p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex items-start gap-3 sm:gap-4">
              <div className="flex-none rounded-lg bg-brand/10 p-2.5 text-brand sm:p-3">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold sm:text-xl">
                  {education.school}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {education.degree} · GPA {education.gpa}
                </p>
              </div>
            </div>
            <span className="text-sm text-muted-foreground">{education.dates}</span>
          </div>

          <div className="mt-7 grid gap-7 md:mt-8 md:grid-cols-2 md:gap-8">
            <div>
              <h4 className="text-sm font-semibold text-foreground">Relevant Coursework</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {education.coursework.map((c) => (
                  <Badge key={c} variant="secondary" className="font-normal">
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Award className="h-4 w-4 text-brand" /> Achievements
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {education.achievements.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full bg-brand" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
