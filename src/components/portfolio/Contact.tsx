import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-muted/30 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-5 min-[380px]:p-7 sm:p-10 lg:p-14">
          <div className="text-xs font-medium uppercase tracking-[0.2em] text-brand">Contact</div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Let's build something.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            I'm open to internships, research collaborations, and interesting engineering problems.
            The fastest way to reach me is email.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              size="lg"
              className="h-auto min-h-10 w-full bg-brand px-3 py-2.5 text-brand-foreground hover:bg-brand/90 sm:w-auto sm:px-8"
            >
              <a
                href={`mailto:${profile.email}`}
                className="min-w-0 whitespace-normal break-all text-center"
              >
                <Mail className="mr-1 h-4 w-4" /> {profile.email}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a href={`tel:${profile.phone}`}>
                <Phone className="mr-1 h-4 w-4" /> {profile.phone}
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
            >
              <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <footer className="mt-10 flex flex-col gap-2 text-center text-xs text-muted-foreground sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:text-left">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span>Built with TanStack Start · Tailwind CSS</span>
        </footer>
      </div>
    </section>
  );
}
