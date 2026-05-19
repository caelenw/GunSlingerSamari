export default function About() {
  return (
    <div style={styles.page}>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.overlay} />

        <div style={styles.heroContent}>
          <div style={styles.tag}>EST. SMALL BATCH OPS</div>
          <h1 style={styles.title}>Gun-Slinger Samari</h1>
          <p style={styles.subtitle}>
            A modern jerky operation forged between fire, smoke, and obsession
            with real flavor integrity.
          </p>
        </div>
      </section>

      {/* ORIGIN SPLIT SECTION */}
      <section style={styles.splitSection}>
        <div style={styles.left}>
          <h2 style={styles.heading}>ORIGIN PROTOCOL</h2>
          <p style={styles.text}>
            It didn’t start as a business. It started as a refusal — to accept
            bland, over-processed jerky pretending to be food.
          </p>

          <p style={styles.text}>
            Early batches were cooked in small smokers, tested in garages,
            refined through failure, and rebuilt from scratch until the flavor
            hit something real.
          </p>
        </div>

        <div style={styles.rightCard}>
          <div style={styles.metricBox}>
            <h3>72+</h3>
            <p>Tested recipes before launch</p>
          </div>

          <div style={styles.metricBox}>
            <h3>100%</h3>
            <p>Small batch production</p>
          </div>

          <div style={styles.metricBox}>
            <h3>0</h3>
            <p>Artificial fillers allowed</p>
          </div>
        </div>
      </section>

      {/* FUTURE VISION SECTION */}
      <section style={styles.future}>
        <h2 style={styles.headingLight}>MISSION SYSTEM</h2>

        <div style={styles.grid}>
          <div style={styles.card}>
            <h3>🔥 FIRE ENGINEERING</h3>
            <p>
              Controlled smoke environments built for flavor depth, not speed.
            </p>
          </div>

          <div style={styles.card}>
            <h3>⚙️ PRECISION CRAFT</h3>
            <p>
              Every batch is measured, adjusted, and refined like a tuned system.
            </p>
          </div>

          <div style={styles.card}>
            <h3>🧬 CLEAN FUEL</h3>
            <p>
              Protein-first design with zero compromise on ingredient integrity.
            </p>
          </div>
        </div>
      </section>

      {/* STORY TIMELINE */}
      <section style={styles.timeline}>
        <h2 style={styles.heading}>EVOLUTION LOG</h2>

        <div style={styles.timelineItem}>
          <div style={styles.dot} />
          <div>
            <h3>Phase 01 — Backyard Testing</h3>
            <p>Small smokers, rough cuts, raw experimentation.</p>
          </div>
        </div>

        <div style={styles.timelineItem}>
          <div style={styles.dot} />
          <div>
            <h3>Phase 02 — Flavor Engineering</h3>
            <p>Dialing smoke levels, spice balance, and texture precision.</p>
          </div>
        </div>

        <div style={styles.timelineItem}>
          <div style={styles.dot} />
          <div>
            <h3>Phase 03 — Brand Formation</h3>
            <p>Gun-Slinger Samari becomes a structured small-batch identity.</p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>This is not mass production.</h2>
        <p style={styles.ctaText}>
          It’s controlled fire. Intentional flavor. Real craft.
        </p>
      </section>

    </div>
  );
}
const styles: { [key: string]: React.CSSProperties } = {

  page: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#0b0f14",
    color: "#fff",
  },

  /* HERO */
  hero: {
    position: "relative",
    height: "65vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    backgroundImage: "url('/images/hero.jpeg')",
    backgroundSize: "contain",
    backgroundPosition: "center",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(180deg, rgba(0,0,0,0.4), rgba(0,0,0,0.85))",
  },

  heroContent: {
    position: "relative",
    maxWidth: "700px",
  },

  tag: {
    fontSize: "12px",
    letterSpacing: "3px",
    opacity: 0.7,
    marginBottom: "10px",
  },

  title: {
    fontSize: "52px",
    fontWeight: 900,
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "16px",
    opacity: 0.85,
    lineHeight: "1.6",
  },

  /* SPLIT */
  splitSection: {
    display: "flex",
    justifyContent: "space-between",
    gap: "40px",
    padding: "80px 10%",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
    minWidth: "280px",
  },

  rightCard: {
    flex: 1,
    minWidth: "280px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  metricBox: {
    padding: "20px",
    backgroundColor: "#111824",
    border: "1px solid #1f2a38",
    borderRadius: "12px",
  },

  /* FUTURE */
  future: {
    padding: "80px 10%",
    backgroundColor: "#0f1620",
    textAlign: "center",
  },

  heading: {
    fontSize: "28px",
    marginBottom: "30px",
  },

  headingLight: {
    fontSize: "28px",
    marginBottom: "30px",
  },

  grid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  card: {
    width: "260px",
    padding: "20px",
    backgroundColor: "#121b27",
    border: "1px solid #243447",
    borderRadius: "12px",
  },

  /* TIMELINE */
  timeline: {
    padding: "80px 10%",
  },

  timelineItem: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    alignItems: "flex-start",
  },

  dot: {
    width: "10px",
    height: "10px",
    backgroundColor: "#ff3b2f",
    borderRadius: "50%",
    marginTop: "6px",
  },

  text: {
    fontSize: "15px",
    opacity: 0.85,
    lineHeight: "1.7",
  },

  /* CTA */
  cta: {
    padding: "90px 20px",
    textAlign: "center",
    backgroundColor: "#0b0f14",
  },

  ctaTitle: {
    fontSize: "28px",
    marginBottom: "10px",
  },

  ctaText: {
    opacity: 0.7,
  },
};