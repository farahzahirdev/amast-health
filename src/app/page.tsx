import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Insurance from "@/components/Insurance";
import Journey from "@/components/Journey";
import MobileCta from "@/components/MobileCta";
import Spravato from "@/components/Spravato";
import Who from "@/components/Who";
import Why from "@/components/Why";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Spravato />
        <Why />
        <Journey />
        <Insurance />
        <Who />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
