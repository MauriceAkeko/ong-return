import styles from '../[slug]/page.module.css'
import data from '@/lib/data/domaine.json'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export async function generateStaticParams() {
  return data.map((item) => ({
    slug: item.slug,
  }));
}

export default async function SkillsDetails({ params }) {

    const { slug } = await params

    const serviceCategory = data.find(
      item => item.slug === slug
    )

    if (!serviceCategory) {
        return notFound()
    }

    return (
        <section className={styles.page}>

            <Link href={"/actions"} className={styles.title}>
                Découvrez EN PLUS
            </Link>

            <div className={styles.container}>
                <ul className={styles.list}>
                    {serviceCategory.services.map((service, index) => (
                        <li key={index} className={styles.item}>
                            {service}
                        </li>
                    ))}
                </ul>
            </div>

        </section>
    )
}