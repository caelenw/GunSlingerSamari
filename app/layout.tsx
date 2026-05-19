import Footer from "./components/Footer";
import Header from "./components/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={styles.body}>

        {/* BACKGROUND LAYER */}
        <div style={styles.background} />

        {/* APP CONTAINER */}
        <div style={styles.appShell}>

          <Header />

          <main style={styles.main}>
            {children}
          </main>

          <Footer />

        </div>

      </body>
    </html>
  );
}
const styles: { [key: string]: React.CSSProperties } = {

  /* BASE BODY */
  body: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#0b0b0b",
    color: "#fff",
  },

  /* SUBTLE GLOBAL BACKGROUND */
  background: {
    position: "fixed",
    inset: 0,
    background: `
      radial-gradient(circle at top, rgba(255,255,255,0.06), transparent 60%),
      radial-gradient(circle at bottom, rgba(255,60,40,0.08), transparent 60%),
      #050505
    `,
    zIndex: -1,
  },

  /* MAIN APP WRAPPER */
  appShell: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },

  /* PAGE CONTENT AREA */
  main: {
    flex: 1,
    width: "100%",

    /* centers content like Shopify / Apple */
    maxWidth: "1200px",
    margin: "0 auto",

    padding: "40px 20px",
  },
};