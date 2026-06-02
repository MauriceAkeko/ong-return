import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

import Navigation from "./component/Navigation/page";
import Footer from "./component/Footer/page";

/* FONTS */

const playfair = Playfair_Display({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

/* METADATA */

export const metadata = {

 

  title: {
    default: "ONG RETURN | Communauté Goh",
    template: "%s | ONG RETURN",
  },

  description:
    "Bienvenue sur le site officiel de l’ONG RETURN, une organisation engagée pour la solidarité, la culture, l’éducation et le développement durable de la communauté Goh en Côte d’Ivoire.",

  keywords: [
    "ONG RETURN",
    "communauté Goh",
    "association culturelle",
    "ONG Côte d’Ivoire",
    "développement communautaire",
    "culture ivoirienne",
    "solidarité villageoise",
    "association communautaire",
    "projets sociaux",
    "jeunesse",
    "culture africaine",
  ],

  authors: [
    {
      name: "ONG RETURN",
      url: "",
    },
  ],

  creator: "ONG RETURN",

  publisher: "ONG RETURN",

  category: "association",

  applicationName: "ONG RETURN",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {

    title: "ONG RETURN | Communauté Goh",

    description:
      "Découvrez les actions, projets et initiatives de l’ONG RETURN pour le développement et la valorisation de la communauté Goh.",

    url: "",

    siteName: "ONG RETURN",

    locale: "fr_FR",

    type: "website",

    images: [
      {
        url: "/logoONG.jpg",
        width: 1200,
        height: 630,
        alt: "ONG RETURN",
      },
    ],
  },

  twitter: {

    card: "summary_large_image",

    title: "ONG RETURN",

    description:
      "Association engagée pour la solidarité, la culture et le développement communautaire.",

    images: ["/logoONG.jpg"],
  },

  icons: {

    icon: [
      {
        url: "/logoONG.ico",
        type: "image/x-icon",
      },

      {
        url: "/logoONG.svg",
        type: "image/svg+xml",
      },

      {
        url: "/logoONG.jpg",
        type: "image/jpeg",
      },
    ],

    shortcut: "/logoONG.ico",

    apple: "/logoONG.jpg",
  },
};

/* ROOT LAYOUT */

export default function RootLayout({ children }) {

  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${poppins.variable}`}
    >
      <body>

        <Navigation />

        <main>
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}