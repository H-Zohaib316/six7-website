import { menu } from "@/data/menu";
import MenuCard from "@/components/ui/MenuCard";
import styles from "./FeaturedMenu.module.css";

export default function FeaturedMenu() {
  return (
    <section className={styles.section} id="meny" aria-labelledby="meny-rubrik">
      <h2 id="meny-rubrik" className={styles.title}>Det här tar du med dig.</h2>
      <ul className={styles.list}>
        {menu.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </ul>
      <a href="#bestall" className="btn btnDark">
        Se hela menyn
      </a>
    </section>
  );
}
