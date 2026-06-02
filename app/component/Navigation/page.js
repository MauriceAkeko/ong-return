'use client'

import styles from "../Navigation/page.module.css";
import Link from "next/link";
import { useState } from "react";
import { TiThMenu } from "react-icons/ti";
import { GiStakeHammer } from "react-icons/gi";

export default function Navigation() {
    const [openMenu, setOpenMenu] = useState(false);

    const dataNav = [
        {
            id:1,
            title: "Accueil",
            url:"/"
        },
         {
            id:2,
            title: "Nos Actions",
            url:"/actions"
        },
         {
            id:3,
            title: "Nos Projets",
            url:"/projets"
        },
         {
            id:4,
            title: "Impact",
            url:"/impact"
        },
         {
            id:5,
            title: " Actualités",
            url:"/actualites"
        },
         {
            id:6,
            title: "S’impliquer",
            url:"/impliquer"
        },
         {
            id:7,
            title: "A propos",
            url:"/about"
        }
      ]
    return(
        <header className={styles.header}>

            <Link href={"/"} className={styles.logo}>
            ONG Return
            </Link>

             <nav
             className={`${styles.nav} ${openMenu ? styles.nav_active: ""}`}
             >
           {dataNav.map((n) => (
            <Link href={n.url} className={styles.items} key={n.id}>
                {n.title}
             </Link>
            ))}
            </nav>

            <button className={styles.btn} onClick={() => setOpenMenu(!openMenu)}>
                {openMenu ? <GiStakeHammer />:<TiThMenu />}
            </button>
        </header>
    )
}