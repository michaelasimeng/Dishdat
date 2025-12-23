import React from "react";
import NavBar from "../../components/NavBar";

export default function OrdersScreen({ onNavigate }) {
  return (
    <div style={{ padding: 20 }}>
      <NavBar currentPage="Orders" onNavigate={onNavigate} />

      <h2>Your Orders</h2>
      <p>No orders yet.</p>

      <button onClick={() => onNavigate("Home")}>
        ← Back to Menu
      </button>
    </div>
  );
}
