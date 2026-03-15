import React from "react";

function Home() {
  return (
    <div  id='home' style={styles.container}>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1>Find Your Dream Car 🚗</h1>
        <p>Best deals on new and used cars</p>
        <button style={styles.button}>Browse Cars</button>
      </section>

      {/* Featured Cars */}
      <section style={styles.section}>
        <h2>Featured Cars</h2>

        <div style={styles.carContainer}>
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
        </div>
      </section>

    </div>
  );
}

const styles = {
  container: {
    background: "#111",
    color: "white",
    minHeight: "100vh"
  },

  hero: {
    height: "400px",
    background: "#222",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },

  button: {
    padding: "10px 20px",
    marginTop: "10px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },

  section: {
    padding: "60px 40px",
    textAlign: "center"
  },

  carContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginTop: "30px",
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
  }
};

export default Home;