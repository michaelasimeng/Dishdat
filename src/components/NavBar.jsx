import React from "react";

export default function NavBar({ currentPage, onNavigate }) {
  const navItems = ["Home", "Orders", "Account"];

  return (
    <nav style={styles.nav}>
      {navItems.map((item) => (
        <button
          key={item}
          onClick={() => onNavigate(item)}
          style={{
            ...styles.btn,
            background:
              currentPage === item ? "#fff" : "transparent",
            color:
              currentPage === item ? "#ff6b00" : "#fff",
          }}
        >
          {item}
        </button>
      ))}
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-around",
    background: "#ff6b00",
    padding: 12,
    borderRadius: 12,
  },
  btn: {
    border: "none",
    padding: "8px 16px",
    borderRadius: 20,
    fontWeight: "bold",
    cursor: "pointer",
  },
};
