import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { GiStarsStack } from "react-icons/gi";
import { MdOutlineBuild } from "react-icons/md";
import { MdWorkspacePremium } from "react-icons/md";
import { GiAnvilImpact } from "react-icons/gi";


export default function Home() {
 const dataActions = [
  {
    id: 1,
    name: "Appui au développement local dans les régions",
  },
  {
    id: 2,
    name: "Mise en place de dispositifs d’accompagnement des projets",
  },
  {
    id: 3,
    name: "Création de fonds de développement communautaire",
  },
  {
    id: 4,
    name: "Appui à la sécurisation foncière rurale",
  },
  {
    id: 5,
    name: "Facilitation du métayage agricole",
  },
  {
    id: 6,
    name: "Accompagnement des investisseurs (notamment diaspora)",
  },
  {
    id: 7,
    name: "Recherche de financements et partenariats",
  },
  {
    id: 8,
    name: "Autonomisation des femmes rurales",
  },
  {
    id: 9,
    name: "Promotion du patrimoine culturel local",
  },
];

const dataProjets = [
  " CHEZ RETURN HOME :",
  "Identifier les besoins des populations",
  "Proposer des projets communautaires ",
  "Renforcement de capacités",
  "mobilisation communautaire ",
  "création de fonds de développement "
];

 const dataJoin = [
    {
      id:1,
      ico:"05",
      name:" ans d'engagement",
    },
     {
      id:2,
      ico: "06",
      name:"Villages identifiés ",
    },
     {
      id:3,
      ico:"03",
      name:"Associations partenaires",
    },
     {
      id:4,
      ico:"05",
      name:"Millions de budget",
    }
  ]
  return (
   
      <main className={styles.main}>
       <section className={styles.container}>
        <h1 className={styles.first_title}>
          Return Home
        </h1>
        <p className={styles.first_text}>
          Agir concrètement pour le développement
        </p>
         <p className={styles.first_text}>
         des communautés du Goh
        </p>
       </section>

       <section className={styles.container}>
         {dataActions.map((A) =>(
          <div className={styles.second_box} key={A.id}>
            {A.name}
          </div>
         ))}

         <Link href={"/actions"} className={styles.second_bt}>
         Découvrir nos actions
         </Link>
       </section>

       <section className={styles.container}>
        <div className={styles.third_content}>
                      <Image
  src={"/fondMain 2.png"}
  alt="imageLogo"
  width={800}
  height={600}
  className={styles.img}
/>
                    </div>

                    <div className={styles.third_text}>
                       <h2 className={styles.third_title}>
                        <ul>
                          {dataProjets.map((P, idx) =>(
                            <li key={idx}>{P}</li>
                          ))}
                        </ul>
                      </h2>
                    
                       <Link href={"/projets"} className={styles.third_link}>
                        Proposer un projet
                        </Link>
                    
                </div>
       </section>

       <section className={styles.container}>
          {dataJoin.map((J) =>(
              <div className={styles.fourth_box} key={J.id}>
                <div className={styles.fourth_icon}>
                  {J.ico}
                </div>
                <p className={styles.fourth_desc}>
                  {J.name}
                </p>
              </div>
            ))}
       </section>

       <section className={styles.container}>
         <h2 className={styles.big_title}>
           Alors rejoins nous !
          </h2>
          <Link href={"/impliquer"} className={styles.link}>
          Cliquer ici
          </Link>
       </section>
      </main>
  );
}
