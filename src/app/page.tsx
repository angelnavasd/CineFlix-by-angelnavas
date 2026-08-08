import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { RecentReleasesSection } from "@/components/landing/RecentReleasesSection";
import { AmenitiesSection } from "@/components/landing/AmenitiesSection";
import { BranchMapSection } from "@/components/landing/BranchMapSection";
import { FaqSection } from "@/components/landing/FaqSection";

export const metadata = {
  title: "CineFlix | Cinema Experience",
  description: "Disfruta de los últimos estrenos en salas IMAX 4K, 4DX E-Motion y VIP Lounge. Reserva y compra tus entradas online con selección interactiva de butacas.",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <RecentReleasesSection />
        <AmenitiesSection />
        <BranchMapSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
