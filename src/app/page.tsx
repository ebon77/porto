import type { Metadata } from "next";
import { PortfolioClient } from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Muhammad Shabran | Portofolio — Web, Mobile & ML/CV Developer",
  description:
    "Portofolio resmi Muhammad Shabran (D4 Teknik Informatika Politeknik Negeri Malang). Proyek Roastmate (Flutter + ML/CV), Magangin (Platform Magang JTI Polinema), pengalaman organisasi, dan kontak internship.",
};

export default function HomePage() {
  return <PortfolioClient />;
}
