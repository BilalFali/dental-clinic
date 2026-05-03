import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesSection from "@/components/Services";

export const metadata: Metadata = {
  title: "Nos Services",
  description:
    "Découvrez nos services dentaires : détartrage, blanchiment, implants, orthodontie, soins de caries et dentisterie pédiatrique à M'sila, Algérie.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Spacer for fixed navbar */}
        <div className="h-20" />
        <ServicesSection />
      </main>
      <Footer />
    </>
  );
}
