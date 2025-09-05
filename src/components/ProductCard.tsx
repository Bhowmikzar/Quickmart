import React from "react";
import { Plus, Minus } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (product: Product) => void;
  cartQuantity?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onRemoveFromCart,
  cartQuantity = 0,
}) => {
  const handleAdd = () => {
    onAddToCart(product);
  };

  const handleRemove = () => {
    if (cartQuantity > 0) {
      onRemoveFromCart(product);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-blue-600">
            ₹{product.price.toFixed(2)}
          </span>

          <div className="flex items-center">
            {cartQuantity === 0 ? (
              <button
                onClick={handleAdd}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200 font-medium min-w-[80px] justify-center"
              >
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
                <button
                  onClick={handleRemove}
                  className="bg-white hover:bg-gray-100 text-gray-800 p-2 rounded-md transition-colors duration-200 shadow-sm"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-medium text-gray-900 min-w-[2rem] text-center">
                  {cartQuantity}
                </span>
                <button
                  onClick={handleAdd}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition-colors duration-200 shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
