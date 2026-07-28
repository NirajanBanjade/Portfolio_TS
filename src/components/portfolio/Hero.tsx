import { ArrowRight, FileText, Github, Linkedin, Mail, Phone, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(60% 40% at 50% 0%, color-mix(in oklab, var(--brand) 20%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <div className="fade-up min-w-0 text-center md:text-left">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-center text-xs text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Available for Full time opportunities.
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight min-[380px]:text-5xl sm:text-6xl md:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">{profile.title}</p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row min-[430px]:flex-wrap min-[430px]:items-center max-md:justify-center">
              <Button
                asChild
                size="lg"
                className="w-full bg-brand text-brand-foreground hover:bg-brand/90 min-[430px]:w-auto"
              >
                <a href="#projects">
                  View Projects <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full min-[430px]:w-auto">
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <FileText className="mr-1 h-4 w-4" /> View Resume
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="w-full min-[430px]:w-auto">
                <Link to="/outside">
                  <Sparkles className="mr-1 h-4 w-4" /> Me outside academics
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-col items-center gap-x-6 gap-y-3 text-sm text-muted-foreground min-[520px]:flex-row min-[520px]:flex-wrap max-md:justify-center md:items-center">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex max-w-full items-center gap-2 break-all hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Phone className="h-4 w-4" /> {profile.phone}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>

          <div className="fade-up flex justify-center md:justify-end">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-6 -z-10 rounded-full opacity-70 blur-2xl"
                style={{
                  backgroundImage:
                    "radial-gradient(50% 50% at 50% 50%, color-mix(in oklab, var(--brand) 45%, transparent), transparent 70%)",
                }}
              />
              <div className="h-56 w-56 overflow-hidden rounded-full border border-border bg-card ring-4 ring-brand/20 min-[380px]:h-64 min-[380px]:w-64 sm:h-72 sm:w-72 md:h-80 md:w-80">
                <img
                  src={profile.imageUrl}
                  alt={`Portrait of ${profile.name}`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
