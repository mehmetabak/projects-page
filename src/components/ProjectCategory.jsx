// src/components/ProjectCategory.jsx
import ProjectCard from './ProjectCard';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Kartların birbiri ardına gelme süresi
    },
  },
};

const ProjectCategory = ({ title, projects, onProjectSelect, setSearchTerm }) => {
  const { t } = useTranslation();

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="flex items-center gap-3 mb-6 border-b border-border pb-3">
        <h2 className="text-2xl font-bold text-primary-text">{t(`categoryNames.${title}`)}</h2>
        <span className="text-xs font-medium text-secondary bg-card border border-border rounded-full px-2.5 py-1">
          {projects.length} {t(projects.length === 1 ? 'projectSingular' : 'projectPlural')}
        </span>
      </div>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={() => onProjectSelect(project)}
            setSearchTerm={setSearchTerm}
          />
        ))}
      </motion.div>
    </motion.section>
  );
};

export default ProjectCategory;