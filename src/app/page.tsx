import { Hero } from "@/components/home/hero";
import { Ticker } from "@/components/home/ticker";
import { About } from "@/components/home/about";
import { Skills } from "@/components/home/skills";
import { Journey } from "@/components/home/journey";
import { Projects } from "@/components/home/projects";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <About />
      <Skills />
      <Journey />
      <Projects />
      <Contact />
    </main>
  );
}
