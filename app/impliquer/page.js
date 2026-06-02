'use client'

import styles from "../impliquer/page.module.css";
import {useRouter} from "next/navigation";


const actions = [
  "Devenir bénévole",
  "Faire un don",
  "Proposer un projet",
  "Devenir partenaire",
];



export default function SimpliquerPage() {

  
  const router = useRouter();
  const handleNavigate = () => {
    router.push("/component/Footer");
  }
  
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1>S’impliquer</h1>

        <p>
          Rejoignez une dynamique communautaire au service
          du développement local.
        </p>
      </section>

      <section className={styles.grid}>
        {actions.map((action, index) => (
          <div className={styles.card} key={index}>
            <h2>{action}</h2>

            <button onClick={handleNavigate}>Participer</button>
          </div>
        ))}
      </section>
    </main>
  );
}