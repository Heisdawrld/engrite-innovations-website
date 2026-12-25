import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { StatsBar } from "@/components/site/stats-bar";
import { About } from "@/components/site/about";
import { Projects } from "@/components/site/projects";
import { Invest } from "@/components/site/invest";
import { Contact } from "@/components/site/contact";
import { FAQ } from "@/components/site/faq";
import { DiasporaSection } from "@/components/site/diaspora-section";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1">
        <Hero />
        <StatsBar />
        <Projects />
        <About />
        <Invest />
        <DiasporaSection />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      <WhatsAppFloat />
    </>
  );
}
