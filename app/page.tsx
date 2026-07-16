import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import SpecStrip from "@/components/SpecStrip";
import Marquee from "@/components/Marquee";
import Experience from "@/components/Experience";
import Focus from "@/components/Focus";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <SpecStrip />
      <Experience />
      <Focus />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
