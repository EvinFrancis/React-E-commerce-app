import React from "react";

function Services() {
  return (
    <div id='services' style={styles.container}>

      <h1 style={styles.title}>Our Services</h1>

      <div style={styles.servicesContainer}>

        <div style={styles.card}>
          <h3>🚗 Car Sales</h3>
          <p>Buy new and used cars from top brands at the best prices.</p>
        </div>

        <div style={styles.card}>
          <h3>🔧 Car Maintenance</h3>
          <p>Professional vehicle inspection and maintenance services.</p>
        </div>

        <div style={styles.card}>
          <h3>💳 Easy Financing</h3>
          <p>Flexible loan and EMI options for purchasing cars.</p>
        </div>

        <div style={styles.card}>
          <h3>🛡️ Car Insurance</h3>
          <p>Get reliable insurance plans for your vehicle.</p>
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

  servicesContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap"
  },

  card: {
    background: "#222",
    padding: "25px",
    width: "250px",
    borderRadius: "10px",
    border: "1px solid #444"
  }
};

export default Services;