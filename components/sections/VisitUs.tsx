import { links } from "@/data/menu";
import styles from "./VisitUs.module.css";

export default function VisitUs() {
  return (
    <section
      className={styles.section}
      id="hitta-hit"
      aria-labelledby="hitta-rubrik"
    >
      <div className={styles.container}>
        {/* LEFT — CONTENT */}
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.dot} />
            HITTA TILL SIX7
          </div>

          <h2 id="hitta-rubrik" className={styles.title}>
            KOM
            <br />
            <span>FÖRBI</span>
            <span className={styles.period}>.</span>
          </h2>

          <p className={styles.intro}>
            Bra sandwiches. Skön stämning.
            <br />
            Mitt i Helsingborg.
          </p>

          <div className={styles.addressBlock}>
            <span className={styles.miniLabel}>DU HITTAR OSS HÄR</span>

            <address className={styles.address}>
              Six7
              <br />
              Carl Krooks gata 33
              <br />
              252 19 Helsingborg
            </address>
          </div>

          <p className={styles.note}>
            Aktuella öppettider hittar du på Instagram och Foodora.
          </p>

          <div className={styles.actions}>
            <a
              href={links.maps}
              className="btn btnPrimary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vägbeskrivning
            </a>

            <a
              href={links.instagram}
              className="btn btnGhost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>

          {/* INTERACTIVE ANIMATED ARROW */}
          <a
            href="#six7-karta"
            className={styles.arrowLink}
            aria-label="Hoppa till kartan över Six7"
          >
            <div className={styles.arrowText}>
              <span className={styles.arrowSmall}>INTE HITTAT HIT ÄN?</span>
              <strong>Följ pilen.</strong>
            </div>

            <span className={styles.arrowCircle}>
              <svg
                className={styles.arrowSvg}
                width="38"
                height="38"
                viewBox="0 0 38 38"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 8L30 30M12 30H30V12"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>

        {/* RIGHT — INTERACTIVE MAP */}
        <div className={styles.mapColumn}>
          <div className={styles.mapTopBar}>
            <span>
              <span className={styles.mapIndicator} />
              SIX7 / HELSINGBORG
            </span>
            <span>56° N / 12° E</span>
          </div>

          <div className={styles.mapFrame} id="six7-karta">
            <iframe
              src="https://www.google.com/maps?q=Carl%20Krooks%20gata%2033%2C%20252%2019%20Helsingborg%2C%20Sweden&z=16&output=embed"
              title="Google Maps – Six7, Carl Krooks gata 33, Helsingborg"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className={styles.mapBadge}>
              <span className={styles.badgeNumber}>67</span>
              <span className={styles.badgeText}>
                YOUR NEXT
                <br />
                SANDWICH STOP
              </span>
            </div>
          </div>

          <div className={styles.mapBottom}>
            <span>
              <span className={styles.locationDot} />
              CARL KROOKS GATA 33
            </span>

            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapExternal}
            >
              ÖPPNA GOOGLE MAPS
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomDecoration} aria-hidden="true">
        <span>SIX7</span>
        <span>HELSINGBORG · SWEDEN</span>
      </div>
    </section>
  );
}
