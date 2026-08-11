import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import VisitNotifier from "@/components/VisitNotifier";

export default function Home() {
  return (
    <div className="portfolio-page">

      <VisitNotifier />

      <AnimatedBackground />

      <div className="portfolio-content">

        <Navbar />

        <main>

          <Hero />

          <Services />

          <About />

          <Skills />

          <Portfolio />

          <Experience />

          <Achievements />

          <Contact />

        </main>

        <Footer />

      </div>

    </div>
  );
}
