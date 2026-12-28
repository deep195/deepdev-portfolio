import Awards from "@/components/Awards";
import Career from "@/components/Career";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import LeadWork from "@/components/LeadWork";
import MoreWork from "@/components/MoreWork";
import Skills from "@/components/Skills";
import StructuredData from "@/components/StructuredData";
import TopBar from "@/components/TopBar";

export default function Home() {
  return (
    <>
      <StructuredData />
      <TopBar />
      <main>
        <Hero />
        <LeadWork />
        <Awards />
        <MoreWork />
        <Career />
        <Skills />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
