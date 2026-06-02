import styles from "../actualites/page.module.css";

const actualites = [
  {
    title: "Foire économique locale",
    content:
      "Organisation d’une foire pour promouvoir les initiatives locales.",
  },

  {
    title: "Sensibilisation à l’auto-emploi",
    content:
      "Conférences et accompagnement des jeunes.",
  },

  {
    title: "Tournoi de cohésion sociale",
    content:
      "16 équipes mobilisées autour du vivre ensemble.",
  },
];

export default function ActualitesPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.big_title}>Actualités</h1>

      <div className={styles.grid}>
        {actualites.map((item, index) => (
          <div className={styles.card} key={index}>
            <h2>{item.title}</h2>

            <p>{item.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}