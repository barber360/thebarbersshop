import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FirstVisitPopup } from "@/components/FirstVisitPopup";
import { QuickActions } from "@/components/QuickActions";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Team } from "@/components/Team";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { BlogTeaser } from "@/components/BlogTeaser";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <FirstVisitPopup />
      <Navbar />
      <Hero />
      <QuickActions />
      <Services />
      <About />
      <Team />
      <Gallery />
      <Testimonials />
      <Reviews />
      <Contact />
      <FAQ />
      <BlogTeaser />
      <Footer />
    </main>
  );
}
