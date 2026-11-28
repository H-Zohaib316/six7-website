"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { links } from "@/data/menu";
import styles from "./Header.module.css";

const nav = [
  { href: "#meny", label: "Meny" },
  { href: "#bestall", label: "Beställ" },
  { href: "#om-oss", label: "Om oss" },
  { href: "#hitta-hit", label: "Hitta hit" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <a href="#start" className={styles.logo} aria-label="Six7, till toppen" onClick={() => setOpen(false)}>
        <Image src="/images/six7-logo.png" alt="Six7" width={48} height={48} priority />
      </a>

      <nav aria-label="Huvudmeny" id="huvudmeny" className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
      </nav>

      <div className={styles.right}>
        <a href={links.foodora} className={`btn btnPrimary ${styles.cta}`} target="_blank" rel="noopener noreferrer">
          Beställ
        </a>
        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="huvudmeny"
          aria-label={open ? "Stäng menyn" : "Öppna menyn"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" className={open ? styles.barsOpen : styles.bars} />
        </button>
      </div>
    </header>
  );
}
