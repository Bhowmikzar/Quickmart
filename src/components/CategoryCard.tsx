import React from 'react';
import { Category } from '../types';
import * as Icons from 'lucide-react';

interface CategoryCardProps {
  category: Category;
  onClick: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  const IconComponent = (Icons as any)[category.icon] || Icons.Package;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
    >
      <div className="relative h-32 sm:h-40 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute top-3 right-3 bg-white bg-opacity-90 rounded-full p-2">
          <IconComponent className="h-5 w-5 text-blue-600" />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-center">{category.name}</h3>
      </div>
    </div>
  );
};