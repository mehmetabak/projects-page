// src/components/CategoryFilters.jsx
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const CategoryFilters = ({ categories, activeCategory, setActiveCategory, projectCounts = {} }) => {
  const { t } = useTranslation();
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => setActiveCategory('All')}
        className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-colors whitespace-nowrap
          ${activeCategory === 'All' ? 'text-primary-text' : 'text-secondary hover:text-primary-text'}`}
      >
        {activeCategory === 'All' && (
          <motion.div
            layoutId="activePill"
            className="absolute inset-0 bg-primary rounded-full"
            style={{ borderRadius: 9999 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10">{t('allCategories')}</span>
      </button>
      {categories.map(category => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-colors whitespace-nowrap
            ${activeCategory === category ? 'text-primary-text' : 'text-secondary hover:text-primary-text'}`}
        >
          {activeCategory === category && (
            <motion.div
              layoutId="activePill"
              className="absolute inset-0 bg-primary rounded-full"
              style={{ borderRadius: 9999 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">
            {category}
            {projectCounts[category] !== undefined && (
              <span className="ml-1.5 opacity-70">({projectCounts[category]})</span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilters;