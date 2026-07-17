import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Portfolio } from "@/components/Portfolio";
import { Events } from "@/components/Events";
import { Partners } from "@/components/Partners";
import { Creators } from "@/components/Creators";
import { Testimonials } from "@/components/Testimonials";
import { CtaFinal } from "@/components/CtaFinal";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Portfolio />
      <Events />
      <Partners />
      <Creators />
      <Testimonials />
      <CtaFinal />
      <Footer />
    </main>
  );
}
