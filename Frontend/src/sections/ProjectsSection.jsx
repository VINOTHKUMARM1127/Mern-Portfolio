import { Link } from "react-router-dom";
import { memo, useMemo, useState, forwardRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbBriefcase, TbStar, TbExternalLink, TbBrandGithub } from "react-icons/tb";
import SectionHeader from "../components/ui/SectionHeader";
import ProjectModal from "../components/projects/ProjectModal";
import { usePortfolio } from "../hooks/usePortfolio";

const TABS = [
  { key: "all", label: "All Projects" },
  { key: "freelancing", label: "Client Work" },
  { key: "personal", label: "Personal" },
];

const ProjectCard = forwardRef(function ProjectCard({ project, onSelect, heading: Heading }, ref) {
  return <motion.article ref={ref} layout initial={false} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.97}} whileHover={{y:-3}} className="project-card relative flex flex-col overflow-hidden">
    <button type="button" className="project-card__trigger absolute inset-0 z-10" aria-haspopup="dialog" aria-label={`View ${project.title}`} onClick={() => onSelect(project)}><span className="sr-only">Open project details</span></button>
    <div className="project-card__media relative overflow-hidden">
      {project.imageUrl ? <img src={project.imageUrl} alt={project.title} loading="lazy" decoding="async" width="900" height="563" /> : <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-violet-100 via-indigo-50 to-cyan-100 dark:from-violet-500/20 dark:via-secondary dark:to-cyan-500/10"><TbBriefcase size={38} className="text-violet-500 dark:text-brand"/><span className="text-sm font-semibold text-violet-800 dark:text-brand">{project.title.split(" — ")[0]}</span></div>}
      {project.featured && <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-panel/95 text-violet-800 dark:text-brand border border-panel px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow-sm"><TbStar size={12}/> Featured</span>}
      {project.year && <span className="absolute bottom-3 right-3 rounded-md bg-panel/95 px-2 py-1 text-xs text-slate-700 dark:text-ink">{project.year}</span>}
    </div>
    <div className="p-4 flex flex-col flex-1">
      <Heading className="project-card__title">{project.title}</Heading>
      <p className="project-card__description">{project.description}</p>
      <div className="project-card__stack">{(project.techStack || []).slice(0,3).map(tech=><span key={tech}>{tech}</span>)}{project.techStack?.length>3 && <span>+{project.techStack.length-3}</span>}</div>
      {(project.liveUrl || project.githubUrl) && <div className="relative z-20 flex gap-2">
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-action project-action--primary" aria-label={`Open ${project.title} live site (new tab)`}><TbExternalLink size={15} aria-hidden="true"/>Live Site</a>}
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-action project-action--secondary" aria-label={`View ${project.title} on GitHub (new tab)`}><TbBrandGithub size={15} aria-hidden="true"/>GitHub</a>}
      </div>}
    </div>
  </motion.article>;
});

const MemoCard = memo(ProjectCard);

function ProjectsSection({ preview = false }) {
  const { projects = [], loading } = usePortfolio();
  const Heading = preview ? "h3" : "h2";
  const [tab, setTab] = useState("all");
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const filtered = useMemo(() => {
    const list = tab === "all" ? projects : projects.filter((p) => p.category === tab);
    return [...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [projects, tab]);

  return (
    <section id="projects" className="section-block relative">
      {/* Ambient backgrounds */}

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <SectionHeader
          headingLevel={preview ? "h2" : "h1"}
          badge="Portfolio"
          badgeIcon={TbBriefcase}
          title="Selected Works"
          subtitle="Client websites and personal applications, with the tools and responsibilities behind each delivery."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TABS.map((t) => (
            <button
              key={t.key}
              aria-pressed={tab === t.key}
              type="button"
              onClick={() => {
                setTab(t.key);
              }}
              className={`px-3 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 ${
                tab === t.key
                  ? "bg-ink text-surface shadow-[0_0_20px_rgba(255,255,255,0.3)] dark:bg-violet-600 dark:text-white dark:shadow-violet-500/20 scale-105"
                  : "bg-ink/5 text-muted hover:bg-ink/10 hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {loading ? (
              Array(preview ? 4 : 6).fill(0).map((_, i) => (
                <motion.div
                  key={`skeleton-${i}`}
                  initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="h-[360px] rounded-2xl bg-ink/[0.02] border border-ink/5 animate-pulse"
                />
              ))
            ) : (
              filtered.slice(0, preview ? 4 : filtered.length).map((p) => (
                <MemoCard key={p._id} project={p} heading={Heading} onSelect={setSelected} />
              ))
            )}
          </AnimatePresence>
        </motion.div>

        {!loading && filtered.length === 0 && (
          <motion.div
            initial={false} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-ink/5 flex items-center justify-center mb-4">
              <TbBriefcase size={32} className="text-muted" />
            </div>
            <Heading className="text-xl font-bold text-ink mb-2">No projects found</Heading>
            <p className="text-subtle">Check back later for new work in this category.</p>
          </motion.div>
        )}
      </div>

      {preview && <div className="text-center mt-8"><Link className="site-button site-button--secondary" to="/projects">View All Projects <span aria-hidden="true">→</span></Link></div>}
      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}

export default memo(ProjectsSection);
