import React from 'react';
import { CategoryCard } from './CategoryCard';
import { categories } from '../data/sampleData';

interface CategoriesViewProps {
  onCategorySelect: (categoryId: string) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({ onCategorySelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
        <p className="text-gray-600 text-lg">Discover amazing products across all categories</p>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onClick={() => onCategorySelect(category.id)}
          />
        ))}
      </div>
    </div>
  );
};