import React from "react";
import { Minus, Plus } from "lucide-react";
import { CartItem as CartItemType } from "../types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
}) => {
  const { product, quantity } = item;
  const total = product.price * quantity;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4 mb-3 sm:mb-4">
      <div className="flex items-start sm:items-center space-x-3 sm:space-x-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
            {product.name}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600">
            ₹{product.price} each
          </p>

          {/* Mobile layout - stack controls vertically */}
          <div className="flex flex-col sm:hidden mt-2 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                  <Minus className="h-3 w-3 text-gray-600" />
                </button>
                <span className="w-6 text-center font-medium text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                  className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                  <Plus className="h-3 w-3 text-gray-600" />
                </button>
              </div>
              <span className="font-bold text-blue-600 text-sm">
                ₹{total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Desktop layout - horizontal controls */}
        <div className="hidden sm:flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <Minus className="h-4 w-4 text-gray-600" />
            </button>
            <span className="w-8 text-center font-medium">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <Plus className="h-4 w-4 text-gray-600" />
            </button>
          </div>
          <span className="font-bold text-blue-600 w-20 text-right">
            ₹{total.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};
