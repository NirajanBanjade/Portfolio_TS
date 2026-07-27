import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Education } from "@/components/portfolio/Education";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { ProjectsMarquee } from "@/components/portfolio/ProjectsMarquee";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nirajan Banjade — Software Engineer & CS Student" },
      {
        name: "description",
        content:
          "Portfolio of Nirajan Banjade — CS student at Texas State University (GPA 3.91), SWE intern at Oak Ridge National Laboratory. Projects across distributed systems, RAG pipelines, and full-stack apps.",
      },
      { property: "og:title", content: "Nirajan Banjade — Software Engineer & CS Student" },
      {
        property: "og:description",
        content:
          "CS @ Texas State · SWE Intern @ Oak Ridge National Laboratory. Distributed systems, RAG, and full-stack engineering.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Education />
      <Experience />
      <Skills />
      <ProjectsMarquee />
      <Certifications />
      <Contact />
    </main>
  );
}
