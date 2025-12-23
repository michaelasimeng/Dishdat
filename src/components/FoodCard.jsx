export default function FoodCard({ item, onAdd }) {
  return (
    <div style={styles.card}>
      <img src={item.image} alt={item.name} style={styles.image} />

      <div style={styles.info}>
        <h4>{item.name}</h4>
        <p>{item.description}</p>
        <strong>GH₵ {item.price}</strong>

        <button style={styles.button} onClick={() => onAdd(item)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    gap: 12,
    padding: 12,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  image: {
    width: 90,
    height: 90,
    objectFit: "cover",
    borderRadius: 10,
  },
  info: {
    flex: 1,
  },
  button: {
    marginTop: 8,
    background: "#ff6b00",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer",
  },
};
