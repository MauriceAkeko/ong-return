'use client'
import styles from "../projets/page.module.css";
import {useRouter} from "next/navigation";

const projets = [
  {
    title: "École primaire de Grébo-Izambré",
    description:
      "Construction de 2 bâtiments scolaires, un magasin et un bureau directeur.",
    budget: "38M FCFA",
    impact: "Projet structurant à fort impact social",
  },

  {
    title: "Foire des investissements locaux",
    description:
      "Soutien à 12 CDL et 3 associations féminines.",
    budget: "5M FCFA",
    impact: "Développement économique local",
  },

  {
    title: "Distribution de kits scolaires",
    description:
      "Soutien éducatif aux enfants des communautés rurales.",
    budget: "500 000 FCFA",
    impact: "Accès à l’éducation",
  },
];

export default function ProjetsPage() {

  const router = useRouter();
  const handleNavigate = () => {
    router.push("/component/Footer");
  }
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1>Nos Projets</h1>

        <p>
          Return Home accompagne les communautés locales à travers
          des projets concrets de développement.
        </p>
      </section>

      <section className={styles.grid}>
        {projets.map((projet, index) => (
          <div className={styles.card} key={index}>
            <h2>{projet.title}</h2>

            <p>{projet.description}</p>

            <span>{projet.budget}</span>

            <small>{projet.impact}</small>
          </div>
        ))}

        <div className={styles.card}>
          <h2>Vous avez un projet ?</h2>
           <button onClick={handleNavigate} className={styles.btn}>Proposer</button>
        </div>

      </section>
    </main>
  );
}