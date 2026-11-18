import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStackTicker from "@/components/TechStackTicker";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Location from "@/components/Location";
import type { Metadata } from "next";
import PersonJsonLd from "@/components/PersonJsonLd";

export default function Home() {
  return (
    <>
     <PersonJsonLd />
      <Navbar />
      <main className="max-w-container-max mx-auto px-margin-md">
        <Hero />
        <TechStackTicker />
        <Experience />
        <Projects />
        <FAQ />
        <Location />
      </main>
      <Footer />
    </>
  );
  
}
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};
