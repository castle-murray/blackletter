import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Capabilities from "@/components/Capabilities";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden />
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Capabilities />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}