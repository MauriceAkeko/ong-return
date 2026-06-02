import styles from "../about/page.module.css";
import Image from "next/image";
const values = [
  {
    title: "Proximité",
    text: "Une ONG proche des communautés et des réalités locales.",
  },

  {
    title: "Participation",
    text: "Les populations sont impliquées dans leur propre développement.",
  },

  {
    title: "Développement",
    text: "Des projets concrets pour améliorer durablement les territoires.",
  },

  {
    title: "Solidarité",
    text: "Créer un lien entre diaspora, investisseurs et communautés.",
  },
];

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
    number: "6",
    label: "Villages partenaires",
  },

  {
    number: "2021",
    label: "Année de création",
  },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      
      <section className={styles.hero}>
        <h1>À Propos</h1>

        <p>
          Return Home est une ONG de développement local créée
          à Gagnoa afin d’accompagner les communautés rurales
          à travers des projets participatifs et durables.
        </p>
      </section>

      <section className={styles.section}>
        <div className={styles.content}>
          
          <div className={styles.text}>
            <h2>Notre Mission</h2>

            <p>
              Promouvoir le développement local communautaire
              participatif à travers l’accompagnement des populations,
              des associations et des initiatives locales.
            </p>

            <p>
              L’ONG agit dans les domaines de l’éducation,
              l’autonomisation des femmes, la cohésion sociale
              et le développement économique local.
            </p>
          </div>

          <Image
            src="/fondMain 2.png"
            alt="ONG Return Home"
            className={styles.image}
            width={500}
            height={300}
          />
        </div>
      </section>

      <section className={styles.stats}>
        {stats.map((item, index) => (
          <div className={styles.statCard} key={index}>
            <h2>{item.number}</h2>

            <p>{item.label}</p>
          </div>
        ))}
      </section>

      <section className={styles.values}>
        <h2>Nos Valeurs</h2>

        <div className={styles.valuesGrid}>
          {values.map((value, index) => (
            <div className={styles.valueCard} key={index}>
              <h3>{value.title}</h3>

              <p>{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.model}>
        <h2>Notre Méthode</h2>

        <div className={styles.steps}>
          <div className={styles.step}>
            <span>1</span>
            <p>Écoute des populations</p>
          </div>

          <div className={styles.step}>
            <span>2</span>
            <p>Structuration des CDL</p>
          </div>

          <div className={styles.step}>
            <span>3</span>
            <p>Formation et accompagnement</p>
          </div>

          <div className={styles.step}>
            <span>4</span>
            <p>Financement des projets</p>
          </div>
        </div>
      </section>
    </main>
  );
}