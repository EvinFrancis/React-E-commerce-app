import React from "react";

function Footer() {
  return (
    <footer id='footer' style={styles.footer}>

      <div style={styles.container}>

        {/* Brand */}
        <div>
          <h2>🚗 AutoMarket</h2>
          <p>Your trusted car dealership.</p>
        </div>

        {/* Links */}
        <div>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>About</p>
          <p>Products</p>
          <p>Contact</p>
        </div>

        {/* Contact */}
        <div>
          <h3>Contact</h3>
          <p>📍 Kerala, India</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ info@automarket.com</p>
        </div>

      </div>

      <p style={styles.copy}>
        © 2026 AutoMarket. All rights reserved.
      </p>

    </footer>
  );
}

const styles = {
  footer: {
    background: "#111",
    color: "white",
    padding: "40px 20px",
    marginTop: "50px"
  },

  container: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: "30px"
  },

  copy: {
    textAlign: "center",
    marginTop: "30px",
    borderTop: "1px solid #444",
    paddingTop: "10px"
  }
};

export default Footer;