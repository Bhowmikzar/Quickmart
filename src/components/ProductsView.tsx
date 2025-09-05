import React, { useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { products, categories } from '../data/sampleData';
import { Product, CartItem } from '../types';

interface ProductsViewProps {
  categoryId: string;
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (product: Product) => void;
  cartItems: CartItem[];
}

export const ProductsView: React.FC<ProductsViewProps> = ({ categoryId, onAddToCart, onRemoveFromCart, cartItems }) => {
  const categoryProducts = useMemo(() => {
    return products.filter(product => product.category === categoryId);
  }, [categoryId]);

  const category = categories.find(cat => cat.id === categoryId);

  const getCartQuantity = (productId: string) => {
    const cartItem = cartItems.find(item => item.product.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  if (!category) {
    return <div>Category not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h2>
        <p className="text-gray-600">Browse our selection of {category.name.toLowerCase()}</p>
      </div>

      {categoryProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onRemoveFromCart={onRemoveFromCart}
              cartQuantity={getCartQuantity(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};