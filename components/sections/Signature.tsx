import SignatureReels from "./SignatureReels";
import styles from "./Signature.module.css";

export default function Signature() {
  return (
    <section className={styles.section} id="signatur" aria-labelledby="signatur-rubrik">
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.wrap}>
        <div className={styles.topline}>
          <span className={styles.toplineTitle}>
            <span className={styles.toplineDot} aria-hidden="true" />
            SIX7 / SIGNATURE SANDWICH
          </span>
          <span className={styles.toplineSide}>FRESH FROM HELSINGBORG</span>
        </div>

        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>VÅR SIGNATUR · DIN NYA FAVORIT</p>

            <h2 id="signatur-rubrik" className={styles.title}>
              <span className={styles.titleSolid}>SIX7</span>
              <span className={styles.titleOutlined}>SUJUK<span className={styles.period}>.</span></span>
            </h2>

            <p className={styles.lead}>
              Vår egen sandwich.
              <br />
              <strong>Smaken säger resten.</strong>
            </p>

            <div className={styles.divider} aria-hidden="true">
              <span />
              <span className={styles.star}>✳</span>
              <span />
            </div>

            <p className={styles.description}>
              En Six7-original som förtjänar sin egen spotlight.
              Kolla in känslan – direkt här på sidan.
            </p>

            <div className={styles.stamp} aria-hidden="true">
              <span>THE</span>
              <strong>67</strong>
              <span>ORIGINAL</span>
            </div>
          </div>

          <SignatureReels />
        </div>

        <div className={styles.bottomline}>
          <span>SIX7 / HELSINGBORG</span>
          <span className={styles.bottomlineCenter}>NOT YOUR ORDINARY SANDWICH</span>
          <span>SIGNATURE 001</span>
        </div>
      </div>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((i) => (
            <span className={styles.marqueeGroup} key={i}>
              SIX7 SUJUK <b>✳</b> MADE TO CRAVE <b>✳</b> SIX7 SUJUK <b>✳</b> MADE TO CRAVE <b>✳</b>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
