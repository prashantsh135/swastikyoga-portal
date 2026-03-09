"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display:"flex",
      justifyContent:"space-between",
      padding:"20px",
      background:"#f3f3f3"
    }}>
      <h2>Swastik Yoga</h2>

      <div style={{display:"flex", gap:"20px"}}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}