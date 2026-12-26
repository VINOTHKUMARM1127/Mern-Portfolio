import { lazy, Suspense, useState } from "react";
import { TbX } from "react-icons/tb";
import { usePortfolio } from "../hooks/usePortfolio";
import PageLayout from "../layouts/PageLayout";
import HeroSection from "../sections/HeroSection";

const SkillsSection = lazy(() => import("../sections/SkillsSection"));
const ProjectsSection = lazy(() => import("../sections/ProjectsSection"));
const ServicesSection = lazy(() => import("../sections/ServicesSection"));
const ProcessSection = lazy(() => import("../sections/ProcessSection"));
const TestimonialsSection = lazy(() => import("../sections/TestimonialsSection"));
const FAQSection = lazy(() => import("../sections/FAQSection"));
const ContactSection = lazy(() => import("../sections/ContactSection"));

// A failed background refresh must not push the already rendered hero down.
function ContentNotice({ message }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="fixed bottom-10 left-4 right-24 z-40 flex items-center gap-2 rounded-xl border border-ink/10 bg-panel p-3 shadow-lg sm:max-w-md">
      <p role="status" className="text-sm text-muted">{message}</p>
      <button type="button" aria-label="Dismiss content notice" onClick={() => setDismissed(true)}
        className="rounded-lg p-2 text-ink hover:bg-ink/5">
        <TbX size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Home() {
  const { error } = usePortfolio();


  return (
    <PageLayout>
      <div className="home-content">
      {error && <ContentNotice message={error} />}

      {/* Conversion Funnel: Awareness → Trust → Proof → Action */}

      {/* 1. Awareness: Who am I? */}
      <section id="home">
        <HeroSection />
      </section>


      {/* 3. Trust: What I know */}
      <Suspense fallback={<div className="min-h-[50vh]" />}>


        {/* 4. Value: Why choose me */}


        {/* 5. Proof: What I've built */}
        <ProjectsSection preview />
        <SkillsSection />

        {/* 6. Services: What I offer */}
        <ServicesSection />

        {/* 7. Process: How I work */}
        <ProcessSection />

        {/* 8. Social Proof: What others say */}
        <TestimonialsSection />

        {/* 9. AEO: Common questions */}
        <FAQSection />

        {/* 10. Action: Get in touch */}
        <ContactSection />
      </Suspense>
      </div>
    </PageLayout>
  );
}
