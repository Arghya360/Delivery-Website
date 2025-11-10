import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Filter, Package, Clock, Globe, Star, CheckCircle, TrendingUp, Calendar, Rocket, Shield, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";
import warehouseImg from "@/assets/warehouse.jpg";
import truckImg from "@/assets/truck-transport.jpg";
import airFreightImg from "@/assets/air-freight.jpg";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  
  const categories = ["All", "E-commerce", "Healthcare", "Automotive", "Food & Beverage", "Express", "Warehousing"];
  
  const categoryColors = {
    "E-commerce": { gradient: "from-purple-500 to-purple-700", border: "border-l-purple-500", bg: "bg-purple-500" },
    "Healthcare": { gradient: "from-pink-400 to-rose-500", border: "border-l-pink-500", bg: "bg-pink-500" },
    "Automotive": { gradient: "from-blue-400 to-cyan-400", border: "border-l-blue-500", bg: "bg-blue-500" },
    "Food & Beverage": { gradient: "from-green-400 to-teal-400", border: "border-l-green-500", bg: "bg-green-500" },
    "Express": { gradient: "from-rose-400 to-yellow-400", border: "border-l-rose-500", bg: "bg-rose-500" },
    "Warehousing": { gradient: "from-cyan-400 to-indigo-700", border: "border-l-cyan-500", bg: "bg-cyan-500" }
  };
  
  const projects = [
    {
      title: "Global Textile Export Initiative",
      client: "Premium Textiles Ltd.",
      category: "E-commerce",
      image: warehouseImg,
      description: "Successfully exported premium quality textile products to European markets, establishing long-term partnerships with major retailers. We managed the entire process from supplier verification to delivery.",
      results: "500+ containers annually, 98% on-time delivery rate",
      challenge: "Ensuring consistent quality and timely shipments across multiple countries",
      solution: "Established sustainable supply chain with rigorous quality control",
      stats: { containers: "500+", onTime: "98%", countries: "15" },
      featured: true
    },
    {
      title: "Agricultural Products Import Program",
      client: "Fresh Foods International",
      category: "Healthcare",
      image: truckImg,
      description: "Facilitated the import of organic agricultural products from Southeast Asian countries, connecting local distributors with quality suppliers and ensuring full regulatory compliance.",
      results: "25% cost reduction, improved product quality",
      challenge: "Navigating complex food safety regulations and import quotas",
      solution: "Pre-clearance system with dedicated compliance team",
      stats: { savings: "25%", quality: "A+", partners: "30+" }
    },
    {
      title: "Electronics Distribution Network",
      client: "TechGlobal Inc.",
      category: "Automotive",
      image: airFreightImg,
      description: "Built a comprehensive distribution network for electronic components, serving manufacturers across multiple countries with efficient logistics and competitive pricing.",
      results: "1000+ SKUs managed, 40% reduction in supply chain lead time",
      challenge: "Managing high-value inventory across multiple distribution points",
      solution: "Integrated inventory management with real-time tracking system",
      stats: { skus: "1000+", reduction: "40%", centers: "8" }
    },
    {
      title: "Machinery Export to Middle East",
      client: "Industrial Solutions LLC",
      category: "Food & Beverage",
      image: warehouseImg,
      description: "Coordinated the export of industrial machinery to the Middle East, handling complex logistics, heavy equipment transportation, and specialized customs procedures.",
      results: "Zero damage incidents, full compliance achieved",
      challenge: "Coordinating oversized cargo and technical documentation",
      solution: "Specialized handling procedures with expert project management",
      stats: { machines: "150+", damage: "0%", weight: "500T" }
    },
    {
      title: "Pharmaceutical Supply Chain",
      client: "MediTrade Global",
      category: "Express",
      image: truckImg,
      description: "Established a temperature-controlled supply chain for pharmaceutical imports, ensuring product integrity and regulatory compliance throughout the journey.",
      results: "99.9% product integrity maintained, full FDA compliance",
      challenge: "Maintaining cold chain requirements across long distances",
      solution: "Advanced monitoring systems with 24/7 temperature tracking",
      stats: { integrity: "99.9%", compliance: "100%", shipments: "200+" }
    },
    {
      title: "Warehouse Automation Project",
      client: "RetailGiant",
      category: "Warehousing",
      image: airFreightImg,
      description: "Implemented automated warehousing system with AI-powered inventory management, robotic picking, and smart storage allocation.",
      results: "50% increase in processing speed, 60% reduction in errors",
      challenge: "Integrating automation without disrupting ongoing operations",
      solution: "Phased implementation with parallel legacy system operation",
      stats: { speed: "+50%", errors: "-60%", robots: "25" }
    },
    {
      title: "Medical Equipment Logistics",
      client: "HealthTech Solutions",
      category: "Healthcare",
      image: warehouseImg,
      description: "Specialized logistics for delicate medical equipment requiring careful handling and installation coordination.",
      results: "Zero damage incidents, 98% on-time installation rate",
      challenge: "Coordinating with installation teams and facility schedules",
      solution: "Integrated scheduling platform with real-time updates",
      stats: { damage: "0%", onTime: "98%", units: "500+" }
    },
    {
      title: "Fashion Retail Distribution",
      client: "StyleHub",
      category: "E-commerce",
      image: truckImg,
      description: "Seasonal fashion distribution with peak-period scalability and returns management optimization.",
      results: "Handled 3x volume during peak season, 70% faster returns processing",
      challenge: "Managing unpredictable seasonal demand spikes",
      solution: "Flexible capacity model with on-demand warehousing",
      stats: { volume: "3x", returns: "+70%", sku: "5000+" }
    },
    {
      title: "Industrial Parts Express",
      client: "ManufacturePro",
      category: "Automotive",
      image: airFreightImg,
      description: "Emergency parts delivery service minimizing manufacturing downtime with 4-hour delivery guarantee.",
      results: "Average delivery time 2.5 hours, 99% success rate",
      challenge: "Maintaining readiness for unpredictable urgent requests",
      solution: "Strategic parts positioning with dedicated express fleet",
      stats: { avgTime: "2.5h", success: "99%", deliveries: "1000+" }
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[hsl(var(--tennis-green))] via-[hsl(var(--court-blue))] to-[hsl(var(--dark-bg))] text-white py-32 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full" style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }} />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
                <Star className="w-4 h-4 text-[hsl(var(--energy-orange))]" />
                <span className="text-white text-sm font-medium">Championship Deliveries</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Success Stories</h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white/90 leading-relaxed">
                Real tournaments. Real equipment. Real results. Discover how we've helped tennis organizations ace their logistics.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-background/80 backdrop-blur-md sticky top-20 z-40 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Filter className="w-5 h-5" />
                  <span className="font-semibold text-foreground">Industry:</span>
                </div>
                {categories.map((category) => {
                  const isActive = activeFilter === category;
                  const color = categoryColors[category as keyof typeof categoryColors];
                  
                  return (
                    <Button
                      key={category}
                      variant={isActive ? "default" : "outline"}
                      size="sm"
                      onClick={() => setActiveFilter(category)}
                      className={`transition-all hover-scale ${
                        isActive && color ? `${color.bg} text-white hover:opacity-90` : ''
                      }`}
                    >
                      {category}
                      {category !== "All" && (
                        <span className="ml-2 text-xs opacity-70">
                          {projects.filter(p => p.category === category).length}
                        </span>
                      )}
                    </Button>
                  );
                })}
              </div>
              
              <div className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredProjects.length}</span> {filteredProjects.length === 1 ? 'project' : 'projects'}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => {
                const color = categoryColors[project.category as keyof typeof categoryColors];
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={project.featured ? "md:col-span-2 lg:col-span-3" : ""}
                  >
                    <Card className={`overflow-hidden project-card border-l-4 ${color.border} h-full group`}>
                      {/* Project Image */}
                      <div className="relative h-56 overflow-hidden">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className={`absolute top-4 right-4 bg-gradient-to-r ${color.gradient} text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg`}>
                          {project.category}
                        </div>
                        {project.featured && (
                          <div className="absolute top-4 left-4 bg-[hsl(var(--energy-orange))] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg flex items-center gap-1">
                            <Star className="w-4 h-4" />
                            Featured
                          </div>
                        )}
                      </div>

                      <CardContent className="p-6">
                        {/* Client Info */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-10 h-10 rounded-full ${color.bg} flex items-center justify-center text-white font-bold text-sm`}>
                            {project.client.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold leading-tight">{project.title}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              {project.client}
                            </p>
                          </div>
                        </div>

                        {/* Key Stats Bar */}
                        <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-muted/50 rounded-lg">
                          {Object.entries(project.stats).map(([key, value], i) => (
                            <div key={i} className="text-center">
                              <div className="text-lg font-bold text-primary">{value}</div>
                              <div className="text-xs text-muted-foreground capitalize">{key}</div>
                            </div>
                          ))}
                        </div>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                          {project.description}
                        </p>

                        {/* Expandable Sections */}
                        <div className="space-y-2 mb-4">
                          <details className="group/details">
                            <summary className="cursor-pointer text-sm font-semibold text-primary flex items-center justify-between hover:text-primary/80">
                              Challenge
                              <span className="text-muted-foreground group-open/details:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="text-sm text-muted-foreground mt-2 pl-4 border-l-2 border-primary/20">
                              {project.challenge}
                            </p>
                          </details>
                          
                          <details className="group/details">
                            <summary className="cursor-pointer text-sm font-semibold text-primary flex items-center justify-between hover:text-primary/80">
                              Solution
                              <span className="text-muted-foreground group-open/details:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="text-sm text-muted-foreground mt-2 pl-4 border-l-2 border-primary/20">
                              {project.solution}
                            </p>
                          </details>
                        </div>

                        {/* Results Footer */}
                        <div className="pt-4 border-t flex items-start gap-2">
                          <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-green-600 mb-1">KEY RESULTS</p>
                            <p className="text-sm font-medium">{project.results}</p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-4 flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            View Case Study
                          </Button>
                          <Button variant="ghost" size="sm">
                            Share
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
            
            {filteredProjects.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-xl text-muted-foreground">No projects found in this category.</p>
                <Button variant="outline" className="mt-4" onClick={() => setActiveFilter("All")}>
                  View All Projects
                </Button>
              </motion.div>
            )}
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-br from-[hsl(var(--tennis-green))]/10 via-background to-[hsl(var(--court-blue))]/10 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[hsl(var(--energy-orange))]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[hsl(var(--tennis-green))]/5 rounded-full blur-3xl" />
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-primary">Real Results from Real Partnerships</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Project Success Metrics</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Numbers that speak louder than words. Our track record of excellence.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { icon: Package, end: 500, suffix: "+", label: "Successful Shipments", sublabel: "Across 6 continents", color: "text-blue-500", bg: "bg-blue-500/10" },
                { icon: Globe, end: 50, suffix: "+", label: "Countries", sublabel: "We've facilitated trade with", color: "text-green-500", bg: "bg-green-500/10" },
                { icon: TrendingUp, prefix: "$", end: 10, suffix: "M+", label: "Trade Volume", sublabel: "Managed annually", color: "text-orange-500", bg: "bg-orange-500/10" },
                { icon: Star, end: 95, suffix: "%", label: "Client Satisfaction", sublabel: "Based on repeat business", color: "text-purple-500", bg: "bg-purple-500/10" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative group"
                >
                  <Card className="p-6 text-center hover-scale border-2 group-hover:border-primary/20 transition-all">
                    <div className={`w-16 h-16 ${stat.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                    <div className={`text-5xl font-bold mb-2 ${stat.color}`}>
                      <AnimatedCounter 
                        end={stat.end} 
                        prefix={stat.prefix} 
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="text-lg font-semibold mb-1">{stat.label}</p>
                    <p className="text-sm text-muted-foreground">{stat.sublabel}</p>
                    
                    {/* Progress Bar */}
                    <div className="mt-4 h-1 bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        className={`h-full ${stat.bg.replace('/10', '')}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Client Testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-20 max-w-6xl mx-auto"
            >
              <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">What Our Clients Say</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    quote: "TennisPortation transformed our tournament logistics. Their understanding of tennis timing and equipment care is unmatched. We've never had a late delivery in 2 years.",
                    author: "Sarah Martinez",
                    role: "Tournament Director",
                    company: "Regional Tennis Association",
                    rating: 5,
                    avatar: "S"
                  },
                  {
                    quote: "Professional, reliable, and they truly understand tennis. From stringing machines to ball hoppers, everything arrives in perfect condition, exactly when we need it.",
                    author: "Michael Chen",
                    role: "Club Manager",
                    company: "Elite Tennis Academy",
                    rating: 5,
                    avatar: "M"
                  },
                  {
                    quote: "Their Match Point Guarantee saved us during a major tournament when we had an equipment emergency. Response time was incredible. True tennis logistics experts!",
                    author: "Jessica Thompson",
                    role: "Operations Manager",
                    company: "Pro Tennis Tours",
                    rating: 5,
                    avatar: "J"
                  }
                ].map((testimonial, index) => (
                  <Card key={index} className="p-6 hover-scale relative overflow-hidden group">
                    {/* Quote Icon Background */}
                    <div className="absolute top-0 right-0 text-9xl text-primary/5 font-serif leading-none select-none">
                      "
                    </div>
                    
                    <div className="relative z-10">
                      {/* Rating Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-[hsl(var(--energy-orange))] text-[hsl(var(--energy-orange))]" />
                        ))}
                      </div>
                      
                      {/* Quote */}
                      <p className="text-muted-foreground mb-6 italic leading-relaxed">
                        "{testimonial.quote}"
                      </p>
                      
                      {/* Author Info */}
                      <div className="flex items-center gap-3 border-t pt-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--tennis-green))] to-[hsl(var(--court-blue))] flex items-center justify-center text-white font-bold text-lg">
                          {testimonial.avatar}
                        </div>
                        <div>
                          <p className="font-semibold">{testimonial.author}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                      
                      {/* Verified Badge */}
                      <div className="mt-4 inline-flex items-center gap-1 text-xs text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        Verified Client
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-32 overflow-hidden">
          {/* Background with Image */}
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--tennis-green))] via-[hsl(var(--court-blue))] to-[hsl(var(--dark-bg))]">
            <img 
              src={warehouseImg}
              alt="Logistics background"
              className="w-full h-full object-cover opacity-10 mix-blend-overlay"
            />
          </div>
          
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-20 right-20 w-64 h-64 bg-[hsl(var(--energy-orange))]/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center text-white max-w-4xl mx-auto"
            >
              {/* Icon Animation */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring" }}
                className="w-20 h-20 bg-[hsl(var(--energy-orange))] rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl"
              >
                <Rocket className="w-10 h-10 text-white" />
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Ready to Start Your Success Story?
              </h2>
              
              <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
                Join 500+ tennis organizations that trust us with their logistics. 
                Let's ace your next tournament together.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button size="lg" className="bg-[hsl(var(--energy-orange))] hover:bg-[hsl(var(--energy-orange))]/90 text-white px-8 py-6 text-lg group">
                  <Calendar className="mr-2" />
                  Schedule Free Consultation
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[hsl(var(--tennis-green))] px-8 py-6 text-lg">
                  Download Case Studies
                </Button>
              </div>

              {/* Trust Signals */}
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/80">
                {[
                  { icon: CheckCircle, text: "No commitment required" },
                  { icon: Clock, text: "15-minute discovery call" },
                  { icon: Shield, text: "100% confidential" }
                ].map((signal, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <signal.icon className="w-5 h-5 text-[hsl(var(--energy-orange))]" />
                    <span>{signal.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;
