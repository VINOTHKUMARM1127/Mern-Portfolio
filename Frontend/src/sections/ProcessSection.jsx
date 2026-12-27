import { memo } from "react";
import { motion } from "framer-motion";
import { TbSearch, TbPalette, TbCode, TbRocket } from "react-icons/tb";
import SectionHeader from "../components/ui/SectionHeader";
import ViewportCard from "../components/ui/ViewportCard";
import { processData } from "../data/staticData";

const icons = [TbSearch, TbPalette, TbCode, TbRocket];
const connector = {
  enter: index => ({
    scaleX: [0, 1],
    transition: { delay: 0.12 + index * 0.065, duration: 0.32, ease: "easeOut" },
  }),
};

function ProcessSection() {
  return (
    <section id="process" className="section-block" aria-label="My development process">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader badge="Process" badgeIcon={TbRocket} title="How I Work"
          subtitle="How I take a web application from an idea to a working release." />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {processData.map((step, index) => {
            const Icon = icons[index];
            return (
              <ViewportCard as="li" key={step._id} index={index} className="process-step p-5">
                <div className="flex items-center gap-3 mb-3" aria-hidden="true">
                  <span className="process-step__icon"><Icon size={20} /></span>
                  <motion.span variants={connector} custom={index} className="flex-1 h-px origin-left bg-brand/25" />
                  <span className="text-xs font-semibold text-subtle">0{step.step}</span>
                </div>
                <h3 className="text-base font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-ink/70 leading-relaxed">{step.description}</p>
              </ViewportCard>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default memo(ProcessSection);
