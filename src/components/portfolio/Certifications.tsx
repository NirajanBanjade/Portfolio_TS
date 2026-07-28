import { BadgeCheck } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { certifications } from "@/lib/portfolio-data";

export function Certifications() {
  return (
    <section className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader eyebrow="Leadership & Development" title="Certifications & Honors" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {certifications.map((c) => (
            <li
              key={c}
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm"
            >
              <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-brand" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
