import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "../layouts/PageLayout";
import { usePortfolio } from "../hooks/usePortfolio";
import WhyHireMeSection from "../sections/WhyHireMeSection";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Services() {
  const { services = [] } = usePortfolio();

  return (
    <PageLayout>
      <div className="pt-32 pb-12 bg-surface relative overflow-hidden">
        {/* Ambient Background Glows */}

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <motion.h1 
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-black text-ink mb-6 tracking-tight"
            >
              Web Development <span className="gradient-text">Expertise</span>
            </motion.h1>
            <motion.p 
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted leading-relaxed"
            >
              My projects span responsive interfaces, content management systems and database-driven applications.
            </motion.p>
          </div>

          {/* Detailed Services Grid */}
          <motion.div
            variants={containerVariants}
            initial={false}
            animate="show"
            className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-12"
          >
            {services.map((service) => (
              <motion.div
                key={service._id}
                id={service._id}
                variants={cardVariants}
                className="group relative flex flex-col p-5 md:p-6 rounded-2xl border border-ink/5 bg-gradient-to-br from-ink/[0.03] to-transparent hover:border-violet-500/30 transition-all duration-500 overflow-hidden"
              >
                {/* Hover Ambient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-transparent to-transparent group-hover:from-violet-500/5 transition-colors duration-500 pointer-events-none" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-ink/5 border border-ink/10 flex items-center justify-center shrink-0 group-hover:bg-violet-500/20 group-hover:border-violet-500/40 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    {service.icon ? (
                      <Code2 aria-hidden="true" className="text-3xl text-brand" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-violet-400" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-ink mb-2 group-hover:text-brand transition-colors">
                      {service.title}
                    </h2>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted leading-relaxed mb-5 relative z-10 text-sm md:text-base">
                  {service.description}
                </p>

                {/* Divider */}
                <div className="w-full h-px bg-ink/5 mb-5 relative z-10" />

                {/* Features List */}
                <div className="flex-grow mb-5 relative z-10">
                  <h3 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">
                    Skills in Practice
                  </h3>
                  <ul className="space-y-3">
                    {service.features?.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-ink/70 text-sm md:text-base">
                        <CheckCircle2 size={20} className="text-brand shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Link
                  to="/projects"
                  className="relative z-10 w-full py-4 rounded-xl border border-ink/10 bg-ink/[0.02] hover:bg-violet-600 hover:text-white hover:border-violet-500 text-ink font-bold tracking-wide flex items-center justify-center gap-2 transition-all duration-300 group/btn"
                >
                  View Projects
                  <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Trust & Process Section appended */}
        <WhyHireMeSection />
      </div>
    </PageLayout>
  );
}
