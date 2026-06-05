import React from 'react';

const FilterBar = ({ filters = [], activeFilters = {}, onFilterChange, onReset }) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {filters.map((filter) => (
        <div key={filter.name} className="flex flex-col min-w-[140px]">
          <select
            value={activeFilters[filter.name] || ''}
            onChange={(e) => onFilterChange(filter.name, e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out text-sm"
          >
            <option value="">{filter.label}</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      ))}
      {onReset && (
        <button
          onClick={onReset}
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline focus:outline-none font-medium"
        >
          Reset Filters
        </button>
      )}
    </div>
  );
};

export default FilterBar;
