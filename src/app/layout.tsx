import type { Metadata } from "next";
import { Oswald, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://muhammad-shabran.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Shabran | Portofolio Web, Mobile & AI Developer",
    template: "%s | Muhammad Shabran",
  },
  description:
    "Portofolio pribadi Muhammad Shabran, mahasiswa D4 Teknik Informatika Politeknik Negeri Malang (Polinema). Web & Mobile Developer (Laravel, Flutter), Machine Learning & Computer Vision Enthusiast, serta System Analyst (SKPL/UML).",
  keywords: [
    "Muhammad Shabran",
    "Portofolio Muhammad Shabran",
    "Politeknik Negeri Malang",
    "Polinema",
    "D4 Teknik Informatika",
    "Web Developer",
    "Mobile Developer",
    "Flutter",
    "Laravel",
    "Machine Learning",
    "Computer Vision",
    "Roastmate",
    "Magangin",
  ],
  authors: [{ name: "Muhammad Shabran", url: "https://github.com/ebon77" }],
  creator: "Muhammad Shabran",
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    title: "Muhammad Shabran | Portofolio Web, Mobile & AI Developer",
    description:
      "Mahasiswa D4 Teknik Informatika Polinema — Web & Mobile Developer, Machine Learning & Computer Vision Enthusiast, System Analyst (SKPL/UML).",
    siteName: "Muhammad Shabran Portfolio",
    images: [
      {
        url: "/images/porto_profile.png",
        width: 940,
        height: 788,
        alt: "Muhammad Shabran Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Shabran | Portofolio Web, Mobile & AI Developer",
    description:
      "Mahasiswa D4 Teknik Informatika Polinema — Web & Mobile Developer, Machine Learning & Computer Vision Enthusiast.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${oswald.variable} ${plusJakarta.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FBF7F4] font-sans text-[#181414]">
        {children}
      </body>
    </html>
  );
}
