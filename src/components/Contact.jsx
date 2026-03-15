import React from "react";

function Contact() {
  return (
    <div id='contact' style={styles.container}>

      <h1 style={styles.title}>Contact Us</h1>

      <p style={styles.text}>
        Have questions about our cars? Send us a message and our team will contact you.
      </p>

      <form style={styles.form}>

        <input
          type="text"
          placeholder="Your Name"
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Your Email"
          style={styles.input}
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          style={styles.textarea}
        ></textarea>

        <button style={styles.button}>Send Message</button>

      </form>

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
    marginBottom: "10px"
  },

  text: {
    marginBottom: "30px",
    fontSize: "18px"
  },

  form: {
    maxWidth: "500px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #444",
    background: "#222",
    color: "white"
  },

  textarea: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #444",
    background: "#222",
    color: "white"
  },

  button: {
    padding: "12px",
    background: "red",
    border: "none",
    borderRadius: "5px",
    color: "white",
    cursor: "pointer"
  }
};

export default Contact;