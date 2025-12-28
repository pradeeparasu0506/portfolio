import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { More } from "@/components/More";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground overflow-x-hidden selection:bg-primary/30">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <More />
      <Contact />
    </main>
  );
}
