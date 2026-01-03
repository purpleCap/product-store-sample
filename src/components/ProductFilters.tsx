import React from 'react';
import InputField from './InputField';

type SortOption = 'none' | 'asc' | 'desc';

interface ProductFiltersProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  categoryFilter: string;
  setCategoryFilter: (val: string) => void;
  categories: string[];
  sortOrder: SortOption;
  setSortOrder: (val: SortOption) => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  searchTerm, setSearchTerm,
  categoryFilter, setCategoryFilter,
  categories,
  sortOrder, setSortOrder
}) => {
  return (
    <aside className="w-full lg:w-64 flex flex-col gap-8 lg:sticky lg:top-20 lg:self-start">
      {/* Search Section */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Search</h3>
        <InputField
           placeholder="What are you looking for?"
           value={searchTerm}
           setValue={setSearchTerm}
        />
      </div>

      {/* Categories Section */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Categories</h3>
        <div className="flex flex-col gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`text-left px-4 py-2 rounded-lg transition-colors capitalize ${
                categoryFilter === c 
                ? 'bg-indigo-600 text-white font-semibold' 
                : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
              }`}
            >
              {c === 'all' ? 'All Items' : c}
            </button>
          ))}
        </div>
      </div>

      {/* Sorting Section */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Sort By</h3>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOption)}
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
        >
          <option value="none">Default</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>
    </aside>
  );
};

export default ProductFilters;