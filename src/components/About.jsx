import React from "react";

function About() {
  return (
    <div id='about' style={styles.container}>
      
      <h1 style={styles.title}>About AutoMarket</h1>

      <p style={styles.text}>
        AutoMarket is a trusted platform for buying and selling high-quality
        cars. We offer a wide selection of vehicles from top brands including
        BMW, Audi, Mercedes, and more.
      </p>

      <div style={styles.section}>
        <h2>Our Mission</h2>
        <p>
          Our mission is to provide the best car buying experience with
          affordable prices, trusted vehicles, and excellent customer service.
        </p>
      </div>

      <div style={styles.section}>
        <h2>Why Choose Us</h2>

        <div style={styles.features}>
          <div style={styles.card}>
            <h3>🚗 Premium Cars</h3>
            <p>Top quality cars from trusted brands.</p>
          </div>

          <div style={styles.card}>
            <h3>💰 Best Prices</h3>
            <p>Affordable deals and flexible pricing.</p>
          </div>

          <div style={styles.card}>
            <h3>⭐ Trusted Service</h3>
            <p>Thousands of happy customers.</p>
          </div>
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
    marginBottom: "20px"
  },

  text: {
    maxWidth: "800px",
    margin: "auto",
    marginBottom: "40px",
    fontSize: "18px"
  },

  section: {
    marginTop: "40px"
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginTop: "20px",
    flexWrap: "wrap"
  },

  card: {
    background: "#222",
    padding: "20px",
    width: "250px",
    borderRadius: "10px",
    border: "1px solid #444"
  }
};

export default About;