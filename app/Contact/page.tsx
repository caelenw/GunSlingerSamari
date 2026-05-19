export default function Contact() {
  return (
    <div style={styles.page}>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <h1 style={styles.title}>Contact Gun-Slinger Samari</h1>
        <p style={styles.subtitle}>
          Questions, bulk orders, or wholesale inquiries — reach out anytime.
        </p>
      </section>

      {/* CONTACT CARDS */}
      <section style={styles.gridSection}>

        <div style={styles.card}>
          <h3>📧 Email</h3>
          <p>support@gunslingersamari.com</p>
        </div>

        <div style={styles.card}>
          <h3>📦 Wholesale Orders</h3>
          <p>bulk@gunslingersamari.com</p>
        </div>

        <div style={styles.card}>
          <h3>⏱ Response Time</h3>
          <p>Usually within 24–48 hours</p>
        </div>

      </section>

      {/* FORM SECTION (UI ONLY) */}
      <section style={styles.formSection}>
        <h2 style={styles.sectionTitle}>Send a Message</h2>

        <div style={styles.form}>
          <input style={styles.input} placeholder="Your Name" />
          <input style={styles.input} placeholder="Your Email" />
          <textarea style={styles.textarea} placeholder="Your Message" />

          <button style={styles.button}>
            Send Message
          </button>
        </div>
      </section>

      {/* FOOTER NOTE */}
      <section style={styles.bottom}>
        <p>
          Built for real customers. No bots. No fluff. Just direct communication.
        </p>
      </section>

    </div>
  );
}
const styles: { [key: string]: React.CSSProperties } = {

  page: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#0b0b0b",
    color: "#fff",
    minHeight: "100vh",
  },

  /* HERO */
  hero: {
    textAlign: "center",
    padding: "80px 20px",
  },

  title: {
    fontSize: "42px",
    fontWeight: 900,
    marginBottom: "10px",
  },

  subtitle: {
    opacity: 0.7,
    fontSize: "16px",
  },

  /* GRID */
  gridSection: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    padding: "40px 20px",
  },

  card: {
    width: "260px",
    padding: "20px",
    backgroundColor: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px",
    backdropFilter: "blur(10px)",
  },

  /* FORM */
  formSection: {
    padding: "80px 20px",
    textAlign: "center",
  },

  sectionTitle: {
    fontSize: "28px",
    marginBottom: "20px",
  },

  form: {
    maxWidth: "500px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.15)",
    backgroundColor: "rgba(0,0,0,0.4)",
    color: "#fff",
    outline: "none",
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.15)",
    backgroundColor: "rgba(0,0,0,0.4)",
    color: "#fff",
    minHeight: "120px",
    outline: "none",
  },

  button: {
    padding: "12px",
    backgroundColor: "#ff3b2f",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
  },

  /* BOTTOM NOTE */
  bottom: {
    textAlign: "center",
    padding: "40px 20px",
    opacity: 0.6,
    fontSize: "14px",
  },
};