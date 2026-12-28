import Awards from "@/components/Awards";
import Career from "@/components/Career";
import Contact, { Footer } from "@/components/Contact";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import MoreWork, { Teardowns } from "@/components/MoreWork";
import Skills from "@/components/Skills";
import StructuredData from "@/components/StructuredData";
import TopBar from "@/components/TopBar";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <StructuredData />
      <TopBar />
      <main className="tiles px-[clamp(0.75rem,1.4vw,1.25rem)] pb-3">
        <Hero />
        <Work />
        <Awards />
        <MoreWork />
        <Career />
        <Teardowns />
        <Skills />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
