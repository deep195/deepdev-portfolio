import Approach from "@/components/home/Approach";
import Awards from "@/components/home/Awards";
import Career from "@/components/home/Career";
import Contact, { Footer } from "@/components/home/Contact";
import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import MoreWork from "@/components/home/MoreWork";
import Motion from "@/components/home/Motion";
import Results from "@/components/home/Results";
import Work from "@/components/home/Work";
import StructuredData from "@/components/StructuredData";
import "./home.css";

export default function Home() {
  return (
    <div className="home">
      <StructuredData />
      <Header />
      <main>
        <Hero />
        <Introduction />
        <Approach />
        <Work />
        <Results />
        <Awards />
        <MoreWork />
        <Career />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </div>
  );
}
