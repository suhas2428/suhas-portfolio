"use client";

import { useCallback, useState } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { IntroSplash } from "@/components/IntroSplash";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";

export function PortfolioClient() {
  const [heroReady, setHeroReady] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-50">
      <IntroSplash onComplete={handleIntroComplete} />
      <Navbar />
      <main>
        <Hero ready={heroReady} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
