import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import CategoryGrid from "@/app/components/CategoryGrid";
import FeatureList from "@/app/components/FeatureList";
import Plans from "@/app/components/Plans";
import Testimonials from "@/app/components/Testimonials";
import BusinessForm from "@/app/components/BusinessForm";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative flex-1 overflow-x-hidden">
        <Hero />
        <CategoryGrid />
        <FeatureList />
        <Plans />
        <Testimonials />
        <BusinessForm />
      </main>
      <Footer />
    </>
  );
}
