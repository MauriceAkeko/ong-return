import styles from "../impact/page.module.css";

const stats = [
  {
    number: "26",
    label: "CDL créés",
  },

  {
    number: "53M",
    label: "FCFA mobilisés",
  },

  {
    number: "16",
    label: "Équipes mobilisées",
  },

  {
    number: "6",
    label: "Villages partenaires",
  },
];

export default function ImpactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1>Notre Impact</h1>

        <p>
          Return Home agit durablement grâce à un modèle participatif
          centré sur les communautés.
        </p>
      </section>

      <section className={styles.stats}>
        {stats.map((item, index) => (
          <div className={styles.card} key={index}>
            <h2>{item.number}</h2>

            <p>{item.label}</p>
          </div>
        ))}
      </section>
    </main>
  );
}