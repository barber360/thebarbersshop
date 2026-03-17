import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { QuickActions } from "@/components/QuickActions";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Team } from "@/components/Team";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <Hero />
      <QuickActions />
      <Services />
      <About />
      <Team />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
