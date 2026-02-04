import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import Testimonials from "@/components/Testimonials";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import CtaSection from "@/components/CtaSection";
import ValueProposition from "@/components/ValueProposition";
import ServiceSection from "@/components/ServiceSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServiceSection />
      <ValueProposition />
      <ProcessSection />
      <FeaturedProjects />
      <Testimonials />
      <CtaSection />
    </>
  );
}
