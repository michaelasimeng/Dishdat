import React, { useState } from "react";

export default function CheckoutScreen({ cart, onNavigate }) {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash",
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    if (!customer.name || !customer.phone || !customer.address) {
      alert("Please fill all details");
      return;
    }

    alert(
      `✅ Order placed!\n\nName: ${customer.name}\nPayment: ${customer.payment}\nTotal: GHS ${total}`
    );

    onNavigate("Orders");
  };

  return (
    <div style={styles.wrapper}>
      <button onClick={() => onNavigate("Cart")} style={styles.backBtn}>
        ← Back to Cart
      </button>

      <h2>Checkout</h2>

      {/* ORDER SUMMARY */}
      <div style={styles.card}>
        {cart.map((item) => (
          <p key={item.id}>
            {item.name} × {item.quantity}
          </p>
        ))}
        <h3>Total: GHS {total}</h3>
      </div>

      {/* CUSTOMER DETAILS */}
      <div style={styles.card}>
        <h3>Delivery Details</h3>

        <input
          name="name"
          placeholder="Full Name"
          value={customer.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={customer.phone}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="address"
          placeholder="Delivery Address"
          value={customer.address}
          onChange={handleChange}
          style={styles.input}
        />
      </div>

      {/* PAYMENT METHOD */}
      <div style={styles.card}>
        <h3>Payment Method</h3>

        <label style={styles.radio}>
          <input
            type="radio"
            name="payment"
            value="Cash"
            checked={customer.payment === "Cash"}
            onChange={handleChange}
          />
          Cash on Delivery
        </label>

        <label style={styles.radio}>
          <input
            type="radio"
            name="payment"
            value="Mobile Money"
            onChange={handleChange}
          />
          Mobile Money (MTN / Vodafone / AirtelTigo)
        </label>
      </div>

      <button style={styles.placeOrderBtn} onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: 420,
    margin: "0 auto",
    padding: 16,
  },
  backBtn: {
    marginBottom: 16,
    background: "none",
    border: "none",
    color: "#ff6b00",
    fontWeight: "bold",
    cursor: "pointer",
  },
  card: {
    background: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
  },
  radio: {
    display: "block",
    marginBottom: 8,
  },
  placeOrderBtn: {
    width: "100%",
    padding: 14,
    background: "#ff6b00",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
  },
};
