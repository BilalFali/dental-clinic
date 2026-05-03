import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingSection from "@/components/Booking";

export const metadata: Metadata = {
  title: "Contact & Rendez-vous",
  description:
    "Prenez rendez-vous au Cabinet Dentaire Dechoucha & Amroune à M'sila. Appelez-nous ou contactez-nous via WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="h-20" />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
