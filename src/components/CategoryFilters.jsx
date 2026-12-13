// src/components/CategoryFilters.jsx
import { useTranslation } from 'react-i18next';

const CategoryFilters = ({ categories, activeCategory, setActiveCategory, projectCounts = {} }) => {
  const { t } = useTranslation();
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
      <button
        type="button"
        aria-pressed={activeCategory === 'All'}
        onClick={() => setActiveCategory('All')}
        className={`relative px-3.5 py-2 text-sm font-medium rounded-full border transition-colors whitespace-nowrap
          ${activeCategory === 'All' ? 'bg-primary text-white border-primary' : 'bg-card text-secondary border-border hover:text-primary-text hover:border-primary/40'}`}
      >
        {t('allCategories')}
        <span className="ml-1.5 opacity-75">({Object.values(projectCounts).reduce((sum, count) => sum + count, 0)})</span>
      </button>
      {categories.map(category => (
        <button
          key={category}
          type="button"
          aria-pressed={activeCategory === category}
          onClick={() => setActiveCategory(category)}
          className={`relative px-3.5 py-2 text-sm font-medium rounded-full border transition-colors whitespace-nowrap
            ${activeCategory === category ? 'bg-primary text-white border-primary' : 'bg-card text-secondary border-border hover:text-primary-text hover:border-primary/40'}`}
        >
          {t(`categoryNames.${category}`)}
          {projectCounts[category] !== undefined && (
            <span className="ml-1.5 opacity-75">({projectCounts[category]})</span>
          )}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilters;