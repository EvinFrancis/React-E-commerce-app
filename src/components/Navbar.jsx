import React from "react";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      
      {/* Logo */}
      <div style={styles.logo}>
        🚗 AutoMarket
      </div>

      {/* Menu */}
      <ul style={styles.menu}>
  <li><a href="#home" style={styles.link}>Home</a></li>
  <li><a href="#products" style={styles.link}>Cars</a></li>
  <li><a href="#about" style={styles.link}>About</a></li>
  <li><a href="#services" style={styles.link}>Services</a></li>
  <li><a href="#contact" style={styles.link}>Contact</a></li>
</ul>

      {/* Search */}
      <input
        type="text"
        placeholder="Search cars..."
        style={styles.search}
      />

      {/* Icons */}
      <div style={styles.icons}>
        ❤️ Wishlist
        🛒 Cart
      </div>

    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#111",
    color: "white",
    fontFamily: "Arial"
  },

  logo: {
    fontSize: "24px",
    fontWeight: "bold"
  },

  menu: {
    display: "flex",
    gap: "25px",
    listStyle: "none",
    cursor: "pointer"
  },

  search: {
    padding: "6px",
    borderRadius: "5px",
    border: "none"
  },

  icons: {
    display: "flex",
    gap: "15px",
    cursor: "pointer"
  },
  link: {
  color: "white",
  textDecoration: "none"
}
};

export default Navbar;