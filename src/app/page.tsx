import Hero from "@/components/sections/Hero";
import ProfessionalHighlights from "@/components/sections/ProfessionalHighlights";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Stack from "@/components/sections/Stacks";
import Certifications from "@/components/sections/Certifications";
import Github from "@/components/sections/Github";

export default function Home() {
  return (
    <>
      <div className="mx-auto w-full max-w-4xl px-6 pt-15 sm:px-6 md:px-8 lg:px-18">
        <Hero />
        <ProfessionalHighlights />
      </div>

      <div className="mx-auto w-full max-w-4xl sm:px-6 md:px-8 lg:px-18">
        <Projects />
      </div>

      <div className="mx-auto w-full max-w-4xl px-6 sm:px-6 md:px-8 lg:px-18">    
        <Experience />
        <Stack />
        <Certifications />
        <Github />
      </div>
    </>
  );
}