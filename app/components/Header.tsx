"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header style={styles.header}>
      <div style={styles.container}>

        {/* LOGO */}
        <Link href="/" style={styles.logo}>
          Gun-Slinger Samari
        </Link>

        {/* MOBILE BUTTON */}
        <button style={styles.burger} onClick={() => setOpen(!open)}>
          ☰
        </button>

        {/* NAV */}
        <nav style={{
          ...styles.nav,
          ...(open ? styles.navOpen : {}),
        }}>

          <Link href="/" style={styles.link} onClick={() => setOpen(false)}>
            Home
          </Link>

          <Link href="/products" style={styles.link} onClick={() => setOpen(false)}>
            Shop
          </Link>

          <Link href="/about" style={styles.link} onClick={() => setOpen(false)}>
            About
          </Link>

          <Link href="/Contact" style={styles.link} onClick={() => setOpen(false)}>
            Contact
          </Link>

          <Link href="/cart" style={styles.cartButton} onClick={() => setOpen(false)}>
            🛒 Cart
          </Link>

          <Link href="/products" style={styles.shopButton} onClick={() => setOpen(false)}>
            Order Now
          </Link>

        </nav>

      </div>
    </header>
  );
}
const styles: { [key: string]: React.CSSProperties } = {

  /* HEADER (GLASS EFFECT) */
  header: {
    position: "sticky",
    top: 0,
    zIndex: 1000,

    backdropFilter: "blur(14px)",
    backgroundColor: "rgba(10,10,10,0.75)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },

  /* CONTAINER */
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "14px 20px",

    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  /* LOGO */
  logo: {
    fontSize: "18px",
    fontWeight: 800,
    letterSpacing: "1px",
    textDecoration: "none",
    color: "#fff",
  },

  /* DESKTOP NAV */
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  /* MOBILE NAV (dropdown) */
  navOpen: {
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    top: "65px",
    right: "20px",

    backgroundColor: "rgba(0,0,0,0.95)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px",
    padding: "14px",
    gap: "12px",
    minWidth: "160px",
  },

  /* LINKS */
  link: {
    textDecoration: "none",
    color: "rgba(255,255,255,0.75)",
    fontSize: "14px",
  },

  /* PRIMARY CTA */
  shopButton: {
    padding: "8px 14px",
    backgroundColor: "#ff3b2f",
    color: "#fff",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: 600,
  },

  /* CART */
  cartButton: {
    padding: "8px 12px",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "13px",
    color: "#fff",
  },

  /* HAMBURGER */
  burger: {
    display: "none",
    fontSize: "22px",
    background: "none",
    border: "none",
    color: "#fff",
    cursor: "pointer",
  },
};