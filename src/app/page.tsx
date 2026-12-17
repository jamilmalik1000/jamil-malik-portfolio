import Experience from "@/components/Experience";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import WhatsAppFab from "@/components/WhatsAppFab";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Timeline from "@/components/sections/Timeline";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/* Experience must mount before Preloader so Lenis exists when the intro locks scroll */}
      <Experience />
      <Preloader />
      <Cursor />
      <Nav />
      <WhatsAppFab />
      <main className="relative overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
