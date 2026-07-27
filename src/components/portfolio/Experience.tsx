import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./SectionHeader";
import { experience } from "@/lib/portfolio-data";

export function Experience() {
  // Reversed so oldest reads at the bottom, newest at the top of the timeline
  const items = [...experience];

  return (
    <section id="experience" className="scroll-mt-20 bg-muted/30 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've worked"
          description="Research and engineering roles across national labs, university labs, and teaching."
        />

        <div className="relative">
          {/* Center spine (desktop) / left rail (mobile) */}
          <div
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-10 sm:space-y-12">
            {items.map((job, i) => {
              const isRight = i % 2 === 0;
              return (
                <li key={`${job.org}-${i}`} className="relative">
                  {/* Dot on the spine */}
                  <span
                    aria-hidden
                    className="absolute left-4 top-2 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-brand bg-background md:left-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>

                  <div className="md:grid md:grid-cols-2 md:gap-12">
                    <div
                      className={
                        isRight
                          ? "min-w-0 pl-9 sm:pl-10 md:col-start-2 md:pl-12"
                          : "min-w-0 pl-9 sm:pl-10 md:col-start-1 md:pl-0 md:pr-12 md:text-right"
                      }
                    >
                      <div
                        className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${
                          !isRight ? "md:justify-end" : ""
                        }`}
                      >
                        <h3 className="font-display text-lg font-semibold">{job.role}</h3>
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">
                          {job.dates}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-brand">
                        {job.org} <span className="text-muted-foreground">· {job.location}</span>
                      </p>

                      <div
                        className={`mt-3 flex flex-wrap gap-1.5 ${
                          !isRight ? "md:justify-end" : ""
                        }`}
                      >
                        {job.stack.map((s) => (
                          <Badge key={s} variant="outline" className="text-xs font-normal">
                            {s}
                          </Badge>
                        ))}
                      </div>

                      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                        {job.bullets.map((b, j) => (
                          <li
                            key={j}
                            className={`flex gap-2 ${
                              !isRight ? "md:flex-row-reverse md:text-right" : ""
                            }`}
                          >
                            <span className="mt-2 h-1 w-1 flex-none rounded-full bg-foreground/40" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
