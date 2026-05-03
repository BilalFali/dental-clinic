import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutSection from "@/components/About";

export const metadata: Metadata = {
  title: "À Propos",
  description:
    "Rencontrez l'équipe du Cabinet Dentaire Dechoucha & Amroune à M'sila. Des professionnels dévoués avec plus de 10 ans d'expérience.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="h-20" />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
