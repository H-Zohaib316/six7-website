"use client";

import { useState } from "react";
import { foodoraMenu } from "@/data/foodora";
import { links } from "@/data/menu";
import styles from "./OrderMenu.module.css";

export default function OrderMenu() {
  const [active, setActive] = useState(foodoraMenu[0].id);
  const category = foodoraMenu.find((c) => c.id === active) ?? foodoraMenu[0];

  return (
    <section className={styles.section} id="bestall" aria-labelledby="bestall-rubrik">
      <div className={styles.head}>
        <h2 id="bestall-rubrik" className={styles.title}>Beställ hem eller hämta.</h2>
        <p className={styles.note}>Du beställer hos Foodora. Här ser du vad som finns.</p>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Menykategorier">
        {foodoraMenu.map((c) => (
          <button
            key={c.id}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={c.id === active}
            aria-controls={`panel-${c.id}`}
            className={`${styles.tab} ${c.id === active ? styles.tabActive : ""}`}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className={styles.list} role="tabpanel" id={`panel-${category.id}`} aria-labelledby={`tab-${category.id}`}>
        {category.items.map((item) => (
          <li key={item.name} className={styles.row}>
            <div>
              <h3 className={styles.name}>{item.name}</h3>
              {item.description && <p className={styles.desc}>{item.description}</p>}
            </div>
            <span className={styles.price}>{item.price}</span>
          </li>
        ))}
      </ul>

      <div className={styles.footer}>
        <a href={links.foodora} className="btn btnPrimary" target="_blank" rel="noopener noreferrer">
          Beställ på Foodora
        </a>
        <p className={styles.small}>Priserna är från Foodora och kan ändras där.</p>
      </div>
    </section>
  );
}
