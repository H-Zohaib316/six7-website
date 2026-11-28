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
            Vår signatur
          </span>
          <span className={styles.toplineSide}>Från Helsingborg</span>
        </div>

        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Din nya favorit</p>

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
              Hemgjord sujuk, tomat, saltgurka, jalapeño och valfri sås.
            </p>

            <div className={styles.stamp} aria-hidden="true">
              <span>VÅR</span>
              <strong>67</strong>
              <span>ORIGINAL</span>
            </div>
          </div>

          <SignatureReels />
        </div>

        <div className={styles.bottomline}>
          <span>Six7 i Helsingborg</span>
          <span className={styles.bottomlineCenter}>Hemgjord sujuk</span>
          <span>Från 98 kr</span>
        </div>
      </div>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((i) => (
            <span className={styles.marqueeGroup} key={i}>
              SIX7 SUJUK <b>✳</b> HEMGJORD <b>✳</b> SIX7 SUJUK <b>✳</b> HEMGJORD <b>✳</b>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
