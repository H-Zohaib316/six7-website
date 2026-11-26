import Image from "next/image";
import { links } from "@/data/menu";
import AnimatedWordmark from "@/components/ui/AnimatedWordmark";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <>
      <section className={styles.hero} id="start" aria-labelledby="hero-title">
        {/* SIX7 HERO BACKGROUND */}
        <div className={styles.imageWrap} aria-hidden="true">
          <Image
            src="/images/hero/herobg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
        </div>

        {/* CINEMATIC SHADING */}
        <div className={styles.imageOverlay} aria-hidden="true" />

        {/* HERO CONTENT */}
        <div className={styles.inner}>
          <div className={styles.content}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              SANDWICHES & DRINKS — HELSINGBORG
            </div>

            <h1 id="hero-title" className={styles.title}>
              <span className={styles.titleLine}>Din nästa</span>

              <span className={`${styles.titleLine} ${styles.accent}`}>
                favorit-
              </span>

              <span className={styles.titleLine}>
                sandwich<span className={styles.period}>.</span>
              </span>
            </h1>

            <p className={styles.lead}>
              Nyöppnat på Carl Krooks gata i Helsingborg.
              <br className={styles.desktopBreak} />
              Välkommen till Six7.
            </p>

            <div className={styles.actions}>
              <a
                href="#meny"
                className={`btn btnPrimary ${styles.primaryButton}`}
              >
                Utforska menyn
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={links.foodora}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btnGhost ${styles.secondaryButton}`}
              >
                Beställ på Foodora
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM EDITORIAL STRIP */}
        <div className={styles.bottomBar}>
          <span>CARL KROOKS GATA 33</span>

          <span className={styles.bottomCenter}>SIX7 — SANDWICHES & CAFÉ</span>

          <span className={styles.bottomRight}>HELSINGBORG, SWEDEN</span>
        </div>
      </section>

      <AnimatedWordmark />
    </>
  );
}
