import React from "react";
import FoodCard from "../../components/FoodCard";
import NavBar from "../../components/NavBar";
import { menu } from "../../data/menu";

export default function MenuScreen({
  onAddToCart,
  cart,
  onNavigate,
  currentPage,
}) {
  return (
    <div style={styles.wrapper}>
      {/* NAVBAR */}
      <NavBar
        currentPage={currentPage}
        onNavigate={onNavigate}
      />

      <header style={styles.header}>
        <h2 style={styles.title}>Dishdat</h2>
        <p style={styles.subtitle}>Order your favourite meals</p>
      </header>

      <main style={styles.content}>
        {menu.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            onAdd={onAddToCart}
          />
        ))}
      </main>

      {/* FLOATING CART BUTTON */}
      {cart.length > 0 && (
        <button
          style={styles.floatingCart}
          onClick={() => onNavigate("Cart")}
        >
          🛒 Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
        </button>
      )}
    </div>
  );
}

const styles = {
  wrapper: { maxWidth: 420, margin: "0 auto", padding: 16 },
  header: { marginBottom: 20 },
  title: { margin: 0, fontSize: 24 },
  subtitle: { marginTop: 4, color: "#666" },
  content: { display: "grid", gap: 12 },
  floatingCart: {
    position: "fixed",
    bottom: 20,
    right: 20,
    background: "#ff6b00",
    color: "#fff",
    padding: "12px 20px",
    borderRadius: 50,
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
