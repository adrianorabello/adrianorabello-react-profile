import { MotionConfig } from "motion/react";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <LanguageProvider>
      {/* Honour the visitor's "reduce motion" setting */}
      <MotionConfig reducedMotion="user">
        <Navigation />
        <main className="overflow-x-hidden">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LanguageProvider>
  );
}
