import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, ArrowLeft, Store } from "lucide-react";
import { CartItem } from "../types";

interface HeaderProps {
  cartItems: CartItem[];
}

export const Header: React.FC<HeaderProps> = ({ cartItems }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const getCurrentView = () => {
    if (location.pathname === "/") return "categories";
    if (location.pathname.startsWith("/products")) return "products";
    if (location.pathname === "/cart") return "cart";
    if (location.pathname === "/checkout") return "checkout";
    return "categories";
  };

  const currentView = getCurrentView();

  const getTitle = () => {
    switch (currentView) {
      case "categories":
        return "QuickMart";
      case "products":
        return "Products";
      case "cart":
        return "Shopping Cart";
      case "checkout":
        return "Checkout";
      default:
        return "QuickMart";
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            {currentView !== "categories" && (
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
            )}
            <div className="flex items-center space-x-2">
              {currentView === "categories" && (
                <Store className="h-6 w-6 text-blue-600" />
              )}
              <h1 className="text-xl font-bold text-gray-900">{getTitle()}</h1>
            </div>
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <ShoppingCart className="h-6 w-6 text-gray-700" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
