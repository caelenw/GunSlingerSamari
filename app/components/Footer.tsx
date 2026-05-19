export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} Beef Jerky Co. All rights reserved.</p>
      <p>support@beefjerkyco.com</p>
    </footer>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    marginTop: "50px",
    padding: "20px",
    borderTop: "1px solid #eee",
    textAlign: "center",
    fontSize: "14px",
    color: "#666",
  },
};