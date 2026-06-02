'use client'
import styles from '../actions/page.module.css'
import Link from 'next/link'

export default  function Actions() {
   
    const dataSkills1 = [
        {
            id:1,
            name:"Social",
            slug:"social",
        },

        {
            id:2,
            name:"Education",
            slug:"education",
        },

        {
            id:3,
            name:"Développement économique",
            slug:"developpement-economique",
        },
    ]

     const dataSkills2 = [
        {
            id:1,
            name:"Environnement ",
            slug:"environnement",
        },

        {
            id:2,
            name:"Culture et jeunesse ",
            slug:"culture-jeunesse",
        },
    ]
    
    return(
        <main className={styles.page}>
            <h2 className={styles.title}>
                Decouvrer nos actions
            </h2>
            <section className={styles.content}>
                {dataSkills1.map((data) =>(
                    <Link key={data.id} href={`/actions/${data.slug}`}  className={styles.box}>
                        {data.name}
                    </Link>
                ))}
            </section>
            <section className={styles.content}>
                {dataSkills2.map((data) =>(
                    <Link key={data.id} href={`/actions/${data.slug}`}  className={styles.box}>
                        {data.name}
                    </Link>
                ))}
            </section>
        </main>
    )
}