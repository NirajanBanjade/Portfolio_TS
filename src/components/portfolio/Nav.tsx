import { useEffect, useState } from "react";
import { FileText, Menu, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { nav, profile } from "@/lib/portfolio-data";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "border-b border-border bg-background/70 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" hash="home" className="font-display text-lg font-semibold tracking-tight">
          {profile.name.split(" ")[0]}
          <span className="text-brand">.</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild size="sm" variant="ghost">
            <Link to="/outside">
              <Sparkles className="mr-1 h-4 w-4" /> Outside
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <FileText className="mr-1 h-4 w-4" /> Resume
            </a>
          </Button>
          <Button asChild size="sm" className="bg-brand text-brand-foreground hover:bg-brand/90">
            <a href="#contact">Get in touch</a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(18rem,calc(100vw-2rem))] overflow-y-auto">
            <SheetTitle className="font-display">Navigate</SheetTitle>
            <div className="mt-6 flex flex-col gap-1">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/outside"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
              >
                Me outside academics
              </Link>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-2 rounded-md border border-border px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
              >
                <FileText className="h-4 w-4" /> View Resume
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
