import { useState } from "react";
import MenuScreen from "./screens/customer/MenuScreen";
import OrdersScreen from "./screens/customer/OrdersScreen";
import CartScreen from "./screens/customer/CartScreen";
import CheckoutScreen from "./screens/customer/CheckoutScreen";


export default function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    const existing = cart.find((c) => c.id === item.id);

    if (existing) {
      setCart(
        cart.map((c) =>
          c.id === item.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // 🔀 PAGE SWITCH
  if (currentPage === "Orders") {
    return <OrdersScreen onNavigate={setCurrentPage} />;
  }

  if (currentPage === "Cart") {
    return (
      <CartScreen
        cart={cart}
        setCart={setCart}
        onNavigate={setCurrentPage}
      />
    );
  }

  return (
    <MenuScreen
      cart={cart}
      onAddToCart={handleAddToCart}
      goToCart={() => setCurrentPage("Cart")}
      onNavigate={setCurrentPage}
    />
  );
}
