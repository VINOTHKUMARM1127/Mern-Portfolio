import { Link } from "react-router-dom";
import { ArrowRight, Code2, LayoutTemplate, Database } from "lucide-react";
import { servicesData } from "../data/staticData";
import SectionHeader from "../components/ui/SectionHeader";
import ViewportCard from "../components/ui/ViewportCard";

const icons = [Code2, LayoutTemplate, Database];

export default function ServicesSection() {
  return (
    <section id="services" className="section-block">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title="Technical Expertise" subtitle="The tools and techniques behind my client websites and personal projects." />
        <div className="grid md:grid-cols-3 gap-5">
          {servicesData.slice(0, 3).map((service, index) => {
            const Icon = icons[index];
            return (
              <ViewportCard key={service._id} index={index} className="service-preview flex flex-col p-5">
                <div className="service-preview__icon"><Icon size={20} aria-hidden="true" /></div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-ink/70 leading-relaxed flex-1">{service.description}</p>
                <Link to={`/services#${service._id}`} className="site-button site-button--secondary mt-5">
                  Explore expertise <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </ViewportCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
