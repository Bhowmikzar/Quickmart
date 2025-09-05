import { useState } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import { categories } from "./data/sampleData";
import { Header } from "./components/Header";
import { CategoriesView } from "./components/CategoriesView";
import { ProductsView } from "./components/ProductsView";
import { CartView } from "./components/CartView";
import { CheckoutView } from "./components/CheckoutView";
import { CartItem, Product } from "./types";

function App() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleCategorySelect = (categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId);
    if (category) {
      const categorySlug = category.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/&/g, "and");
      navigate(`/products/${categorySlug}`);
    }
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  const handleRemoveProductFromCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);
      if (existingItem && existingItem.quantity > 1) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter((item) => item.product.id !== product.id);
    });
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartItems={cartItems} />
      <main className="pb-8">
        <Routes>
          <Route
            path="/"
            element={<CategoriesView onCategorySelect={handleCategorySelect} />}
          />
          <Route
            path="/products/:categoryName"
            element={
              <ProductsViewWrapper
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveProductFromCart}
                cartItems={cartItems}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartView
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onProceedToCheckout={() => navigate("/checkout")}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <CheckoutView
                cartItems={cartItems}
                onOrderComplete={handleOrderComplete}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

function ProductsViewWrapper({
  onAddToCart,
  onRemoveFromCart,
  cartItems,
}: {
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (product: Product) => void;
  cartItems: CartItem[];
}) {
  const { categoryName } = useParams<{ categoryName: string }>();

  // Find category by name slug
  const category = categories.find((cat) => {
    const categorySlug = cat.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/&/g, "and");
    return categorySlug === categoryName;
  });

  return (
    <ProductsView
      categoryId={category?.id || ""}
      onAddToCart={onAddToCart}
      onRemoveFromCart={onRemoveFromCart}
      cartItems={cartItems}
    />
  );
}

export default App;
