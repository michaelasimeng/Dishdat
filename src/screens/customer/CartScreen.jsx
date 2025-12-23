export default function CartScreen({ cart, setCart, onNavigate }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Your Cart is empty</h2>
        <button onClick={() => onNavigate("Home")}>
          Go back to menu
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} style={{ marginBottom: 10 }}>
          <strong>{item.name}</strong> × {item.quantity}
        </div>
      ))}

      <h3>Total: GHS {total}</h3>

      ✅ {/* THIS BUTTON WAS THE PROBLEM */}
      <button
        onClick={() => onNavigate("Checkout")}
        style={{
          marginTop: 20,
          padding: 12,
          width: "100%",
          background: "#ff6b00",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          fontWeight: "bold",
        }}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
