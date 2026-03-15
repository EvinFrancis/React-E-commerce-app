import React from "react";

function Products() {
  return (
    <div  id ='products'style={styles.container}>

      <h1 style={styles.title}>Our Cars</h1>

      <div style={styles.productsContainer}>

        <div style={styles.card}>
          <img
            src="https://via.placeholder.com/300x200"
            alt="car"
            style={styles.image}
          />
          <h3>BMW X5</h3>
          <p>$55,000</p>
          <button style={styles.button}>View Details</button>
        </div>

        <div style={styles.card}>
          <img
            src="https://via.placeholder.com/300x200"
            alt="car"
            style={styles.image}
          />
          <h3>Audi A6</h3>
          <p>$48,000</p>
          <button style={styles.button}>View Details</button>
        </div>

        <div style={styles.card}>
          <img
            src="https://via.placeholder.com/300x200"
            alt="car"
            style={styles.image}
          />
          <h3>Mercedes C-Class</h3>
          <p>$52,000</p>
          <button style={styles.button}>View Details</button>
        </div>

        <div style={styles.card}>
          <img
            src="https://via.placeholder.com/300x200"
            alt="car"
            style={styles.image}
          />
          <h3>Tesla Model 3</h3>
          <p>$60,000</p>
          <button style={styles.button}>View Details</button>
        </div>

      </div>

    </div>
  );
}

const styles = {
  container: {
    background: "#111",
    color: "white",
    minHeight: "100vh",
    padding: "60px 40px",
    textAlign: "center"
  },

  title: {
    fontSize: "40px",
    marginBottom: "40px"
  },

  productsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap"
  },

  card: {
    background: "#222",
    padding: "20px",
    width: "260px",
    borderRadius: "10px",
    border: "1px solid #444"
  },

  image: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "10px"
  },

  button: {
    padding: "10px 20px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Products;