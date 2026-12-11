import { Header } from "./components/Header";
import { Hero, Marquee } from "./components/Hero";
import { About, Benefits, Process } from "./components/About";
import { Packages, Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { Faq, Testimonials } from "./components/Testimonials";
import { Contact, FloatingActions, Footer } from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-cream-100 antialiased">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Benefits />
        <Services />
        <Process />
        <Packages />
        <Gallery />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
