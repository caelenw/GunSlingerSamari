import Link from "next/link";

export default function Home() {
  return (
    <div style={styles.page}>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.overlay} />

        <div style={styles.heroContent}>
          <p style={styles.kicker}>SMALL BATCH • FIRE SMOKED • PREMIUM</p>

          <h1 style={styles.title}>
            Gun-Slinger Samari
          </h1>

          <p style={styles.subtitle}>
            Handcrafted smoked beef jerky forged for those who demand real flavor.
            No fillers. No shortcuts. Just fire, smoke, and meat done right.
          </p>

          <div style={styles.buttonRow}>
            <Link href="/products" style={styles.primaryButton}>
              Shop Now
            </Link>

            <Link href="/about" style={styles.secondaryButton}>
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={styles.trustBar}>
        <div>🔥 Small Batch</div>
        <div>💪 High Protein</div>
        <div>🇺🇸 Made in USA</div>
        <div>🌿 No Preservatives</div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Best Sellers</h2>

        <div style={styles.productGrid}>

          <div style={styles.productCard}>
            <h3>Original Smoke</h3>
            <p>Classic hardwood smoked jerky with deep flavor.</p>
            <div style={styles.price}>$12.99</div>
            <Link href="/products" style={styles.buyButton}>View Product</Link>
          </div>

          <div style={styles.productCard}>
            <h3>Spicy Teriyaki</h3>
            <p>Sweet heat balanced with bold smoke.</p>
            <div style={styles.price}>$13.99</div>
            <Link href="/products" style={styles.buyButton}>View Product</Link>
          </div>

          <div style={styles.productCard}>
            <h3>Smoked BBQ</h3>
            <p>Rich BBQ flavor with slow smoke finish.</p>
            <div style={styles.price}>$13.99</div>
            <Link href="/products" style={styles.buyButton}>View Product</Link>
          </div>

        </div>
      </section>

      {/* VALUE SECTION */}
      <section style={styles.sectionAlt}>
        <h2 style={styles.sectionTitle}>Why Gun-Slinger Samari?</h2>

        <div style={styles.grid}>

          <div style={styles.card}>
            <h3>🔥 Fire-Smoked Craft</h3>
            <p>Slow smoked in controlled batches for deep flavor layering.</p>
          </div>

          <div style={styles.card}>
            <h3>💪 Real Fuel</h3>
            <p>High protein snacks designed for real life performance.</p>
          </div>

          <div style={styles.card}>
            <h3>🌿 Clean Ingredients</h3>
            <p>No chemicals. No fillers. Just honest meat and spice.</p>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>
          This isn’t snack food. It’s fuel.
        </h2>

        <p style={styles.ctaText}>
          Experience handcrafted jerky built with intention, not mass production.
        </p>

        <Link href="/products" style={styles.ctaButton}>
          Explore All Products
        </Link>
      </section>

    </div>
  );
}const styles: { [key: string]: React.CSSProperties } = {

  /* PAGE */
  page: {
    fontFamily: "Arial, sans-serif",
    color: "#fff",
    background: "radial-gradient(circle at top, #1a1a1a 0%, #0b0b0b 60%, #050505 100%)",
    minHeight: "100vh",
  },

  /* HERO */
  hero: {
    position: "relative",
    height: "90vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "0 20px",

    backgroundImage: "url('/images/hero.jpeg')",
    backgroundSize: "contain",
    backgroundPosition: "center",
    boxShadow: "inset 0 -140px 140px rgba(0,0,0,0.85)",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.85))",
  },

  heroContent: {
    position: "relative",
    maxWidth: "800px",
  },

  kicker: {
    fontSize: "12px",
    letterSpacing: "3px",
    opacity: 0.7,
    marginBottom: "10px",
  },

  title: {
    fontSize: "58px",
    fontWeight: 900,
    marginBottom: "15px",
  },

  subtitle: {
    fontSize: "18px",
    opacity: 0.85,
    lineHeight: "1.6",
  },

  buttonRow: {
    marginTop: "25px",
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  primaryButton: {
    padding: "12px 22px",
    backgroundColor: "#ff3b2f",
    color: "#fff",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: 600,
  },

  secondaryButton: {
    padding: "12px 22px",
    border: "1px solid rgba(255,255,255,0.4)",
    color: "#fff",
    borderRadius: "10px",
    textDecoration: "none",
  },

  /* TRUST BAR */
  trustBar: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    padding: "18px",
    backgroundColor: "rgba(0,0,0,0.75)",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    fontSize: "13px",
    letterSpacing: "1px",
    flexWrap: "wrap",
  },

  /* SECTIONS */
  section: {
    padding: "90px 20px",
    textAlign: "center",
  },

  sectionAlt: {
    padding: "90px 20px",
    textAlign: "center",
    backgroundColor: "rgba(255,255,255,0.02)",
  },

  sectionTitle: {
    fontSize: "32px",
    marginBottom: "40px",
  },

  /* PRODUCTS */
  productGrid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  productCard: {
    width: "260px",
    padding: "20px",
    borderRadius: "14px",
    backgroundColor: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: "blur(10px)",
  },

  price: {
    marginTop: "10px",
    fontWeight: "bold",
  },

  buyButton: {
    display: "inline-block",
    marginTop: "12px",
    padding: "8px 14px",
    backgroundColor: "#ff3b2f",
    color: "#fff",
    borderRadius: "8px",
    textDecoration: "none",
  },

  /* VALUE GRID */
  grid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  card: {
    width: "260px",
    padding: "20px",
    backgroundColor: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px",
  },

  /* CTA */
  cta: {
    padding: "100px 20px",
    textAlign: "center",
  },

  ctaTitle: {
    fontSize: "34px",
    marginBottom: "10px",
  },

  ctaText: {
    opacity: 0.7,
    marginBottom: "20px",
  },

  ctaButton: {
    display: "inline-block",
    padding: "14px 26px",
    backgroundColor: "#ff3b2f",
    color: "#fff",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: 600,
  },
};