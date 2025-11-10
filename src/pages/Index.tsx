import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceSelector from "@/components/ServiceSelector";
import TrackingSection from "@/components/TrackingSection";
import TrustBadges from "@/components/TrustBadges";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Statistics from "@/components/Statistics";
import ProcessSection from "@/components/ProcessSection";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <TrustBadges />
        <ServiceSelector />
        <TrackingSection />
        <Services />
        <WhyChooseUs />
        <Statistics />
        <ProcessSection />
        <Testimonials />
        <FAQ />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
