import { Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SectionHeader } from "./SectionHeader";
import { projects } from "@/lib/portfolio-data";

function isUsableUrl(url: string) {
  return (
    url !== "#" && (url.startsWith("https://") || url.startsWith("http://") || url.startsWith("/"))
  );
}

export function ProjectsMarquee() {
  const doubled = [...projects, ...projects];

  return (
    <section
      id="projects"
      className="scroll-mt-20 overflow-hidden bg-muted/30 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work"
          description="A rolling look at projects I've built - hover to pause and click for details."
        />
      </div>

      <div className="marquee-pause-hover group relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-background to-transparent sm:w-16 lg:w-24"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-background to-transparent sm:w-16 lg:w-24"
        />

        <div className="marquee-track flex gap-4 sm:gap-6" data-marquee-track>
          {doubled.map((p, i) => (
            <Dialog key={`${p.name}-${i}`}>
              <Card className="flex w-[calc(100vw-2rem)] max-w-[400px] flex-none flex-col border-border transition-colors hover:border-brand/40 sm:w-[400px]">
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="flex flex-1 flex-col p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand sm:p-6"
                    aria-label={`View details for ${p.name}`}
                  >
                    <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <Badge key={s} variant="outline" className="text-xs font-normal">
                          {s}
                        </Badge>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {p.purpose}
                    </p>
                  </button>
                </DialogTrigger>

                <div className="flex gap-2 border-t border-border p-5 pt-4 sm:p-6 sm:pt-4">
                  {isUsableUrl(p.codeUrl) ? (
                    <Button asChild size="sm" variant="outline">
                      <a href={p.codeUrl} target="_blank" rel="noreferrer">
                        <Github className="mr-1.5 h-4 w-4" /> GitHub
                      </a>
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      <Github className="mr-1.5 h-4 w-4" /> GitHub
                    </Button>
                  )}
                </div>
              </Card>

              <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="pr-8 font-display text-2xl">{p.name}</DialogTitle>
                  <DialogDescription className="leading-relaxed">{p.purpose}</DialogDescription>
                </DialogHeader>

                <div>
                  <h4 className="mb-2 text-sm font-semibold">Tech stack</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <Badge key={s} variant="outline" className="text-xs font-normal">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-semibold">Features</h4>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {p.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <DialogFooter className="mt-2 flex-row justify-start space-x-2">
                  {isUsableUrl(p.codeUrl) ? (
                    <Button asChild size="sm" variant="outline">
                      <a href={p.codeUrl} target="_blank" rel="noreferrer">
                        <Github className="mr-1.5 h-4 w-4" /> GitHub
                      </a>
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      <Github className="mr-1.5 h-4 w-4" /> GitHub
                    </Button>
                  )}
                </DialogFooter>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
