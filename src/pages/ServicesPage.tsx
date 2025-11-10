import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section with Image */}
        <section className="relative bg-[hsl(var(--dark-bg))] text-white py-32 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="/src/assets/air-freight.jpg" 
              alt="Air freight logistics" 
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--dark-bg))] via-[hsl(var(--dark-bg))]/80 to-[hsl(var(--dark-bg))]/60" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <h1 className="text-6xl font-bold mb-6 max-w-3xl">Our Comprehensive Trade Solutions</h1>
            <p className="text-xl max-w-2xl mb-8 leading-relaxed">
              We offer a complete range of export-import services designed to make international trade simple, efficient, and profitable for your business.
            </p>
            <Link to="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold hover-scale px-8 py-6 text-lg">
                Request a Quote
              </Button>
            </Link>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>

        {/* Services Component */}
        <Services />

        {/* Industries We Serve */}
        <section className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-4 text-center">Industries We Serve</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Delivering specialized solutions across diverse sectors of global trade
            </p>
            <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { name: "Agricultural Products & Food Items", icon: "🌾" },
                { name: "Textiles & Garments", icon: "👔" },
                { name: "Electronics & Technology", icon: "💻" },
                { name: "Machinery & Equipment", icon: "⚙️" },
                { name: "Chemicals & Pharmaceuticals", icon: "🧪" },
                { name: "Consumer Goods", icon: "🛍️" },
                { name: "Automotive Parts", icon: "🚗" },
                { name: "Building Materials", icon: "🏗️" },
                { name: "Handicrafts & Home Décor", icon: "🎨" }
              ].map((industry, index) => (
                <div 
                  key={index} 
                  className="p-6 bg-card rounded-xl text-center hover-scale border group hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="text-4xl mb-3">{industry.icon}</div>
                  <p className="font-semibold relative z-10">{industry.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-4xl font-bold mb-4 text-center">Our Process</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              A streamlined 8-step journey from consultation to delivery
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                { step: "01", title: "Consultation", desc: "We understand your requirements and business goals" },
                { step: "02", title: "Sourcing/Planning", desc: "We identify the best suppliers or buyers and create a detailed action plan" },
                { step: "03", title: "Negotiation", desc: "We negotiate favorable terms on your behalf" },
                { step: "04", title: "Documentation", desc: "We prepare and process all necessary paperwork" },
                { step: "05", title: "Quality Control", desc: "We ensure product quality meets your standards" },
                { step: "06", title: "Shipping & Logistics", desc: "We coordinate transportation and tracking" },
                { step: "07", title: "Customs Clearance", desc: "We handle all customs procedures" },
                { step: "08", title: "Delivery", desc: "We ensure safe delivery to your destination" }
              ].map((process, index) => (
                <div key={index} className="relative p-6 bg-card rounded-xl hover-scale border group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -translate-y-10 translate-x-10" />
                  <div className="text-6xl font-bold text-primary/10 absolute top-2 right-2 group-hover:scale-110 transition-transform duration-300">{process.step}</div>
                  <h3 className="text-xl font-bold mb-3 relative z-10 text-primary">{process.title}</h3>
                  <p className="text-sm text-muted-foreground relative z-10 leading-relaxed">{process.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section with Image */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="/src/assets/delivery-person.jpg" 
              alt="Delivery service" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/90" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-5xl font-bold mb-6 text-white">Ready to Get Started?</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-white/90 leading-relaxed">
              Let us handle your international trade operations while you focus on growing your business.
            </p>
            <Link to="/contact">
              <Button className="bg-white text-primary hover:bg-white/90 font-semibold hover-scale px-8 py-6 text-lg shadow-2xl">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
