import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Award, Target, Zap, Shield, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";

const About = () => {
  const timeline = [
    { year: "2010", title: "Company Founded", description: "Started with a vision to revolutionize logistics with a single delivery truck and unwavering determination." },
    { year: "2013", title: "National Expansion", description: "Opened 5 regional distribution centers across the country, expanding our reach and capabilities." },
    { year: "2016", title: "Technology Integration", description: "Launched real-time tracking system, bringing transparency and control to our customers." },
    { year: "2019", title: "International Growth", description: "Expanded operations to 20+ countries, establishing a truly global logistics network." },
    { year: "2022", title: "Green Initiative", description: "Transitioned 50% of our fleet to electric vehicles, leading the industry in sustainability." },
    { year: "2025", title: "AI Innovation", description: "Implemented AI-powered route optimization, maximizing efficiency and reducing delivery times." }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section with Image */}
        <section className="relative bg-[hsl(var(--dark-bg))] text-white py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="/src/assets/warehouse.jpg" 
              alt="Warehouse" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--dark-bg))] via-[hsl(var(--dark-bg))]/90 to-transparent" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.h1 
              className="text-6xl font-bold mb-6 max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Connecting Global Markets, Delivering Excellence
            </motion.h1>
            <motion.p 
              className="text-xl max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Welcome to TransportLogistic, your trusted partner in international trade. With years of experience in the export-import industry, we bridge continents and connect businesses with opportunities across the globe.
            </motion.p>
          </div>
        </section>

        {/* Who We Are with Image */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="/src/assets/truck-transport.jpg" 
                    alt="Global logistics network" 
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  We are a dynamic export-import company dedicated to facilitating seamless international trade operations. Our expertise spans multiple industries and markets, enabling businesses of all sizes to expand their reach and access quality products from around the world.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We serve clients across multiple continents with professionalism, integrity, and efficiency, building lasting partnerships that drive global commerce forward.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Mission & Vision */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
              <Card className="p-8 hover-scale relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
                <Target className="w-12 h-12 text-primary mb-4" />
                <h2 className="text-3xl font-bold mb-4 text-primary">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To simplify global trade by providing reliable, cost-effective, and efficient export-import solutions that help our clients grow their businesses internationally. We strive to build lasting partnerships based on trust, transparency, and exceptional service.
                </p>
              </Card>
              <Card className="p-8 hover-scale relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
                <TrendingUp className="w-12 h-12 text-primary mb-4" />
                <h2 className="text-3xl font-bold mb-4 text-primary">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To become a leading force in international trade, recognized for our commitment to excellence, innovation, and customer satisfaction. We envision a world where businesses can trade globally without barriers, and we're here to make that vision a reality.
                </p>
              </Card>
            </div>

            <h3 className="text-3xl font-bold mb-12 text-center">Our Success in Numbers</h3>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter end={500} suffix="+" />
                </p>
                <p className="text-lg">Successful Shipments</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <p className="text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter end={50} suffix="+" />
                </p>
                <p className="text-lg">Countries Served</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <p className="text-5xl font-bold text-primary mb-2">
                  $<AnimatedCounter end={10} suffix="M+" />
                </p>
                <p className="text-lg">Trade Volume Annually</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <p className="text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter end={95} suffix="%" />
                </p>
                <p className="text-lg">Client Satisfaction</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.h2 
              className="text-4xl font-bold mb-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Core Values
            </motion.h2>
            <motion.p 
              className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              The principles that guide every decision we make and every action we take
            </motion.p>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
              {[
                { icon: Shield, title: "Integrity", desc: "We conduct business with honesty and ethical practices" },
                { icon: Target, title: "Excellence", desc: "We strive for the highest standards in everything we do" },
                { icon: Award, title: "Customer Focus", desc: "Your success is our success" },
                { icon: Zap, title: "Innovation", desc: "We continuously improve our processes and services" },
                { icon: TrendingUp, title: "Reliability", desc: "We deliver on our promises, every time" }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-8 text-center hover-scale h-full relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <value.icon className="w-10 h-10 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.desc}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey - Timeline with Connecting Line */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Journey</h2>
            <div className="max-w-4xl mx-auto relative">
              {/* Connecting Line */}
              <motion.div 
                className="absolute left-8 top-8 bottom-8 w-0.5 bg-primary/30"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                style={{ transformOrigin: "top" }}
              />
              
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <motion.div 
                    key={index} 
                    className="flex gap-6 items-start relative"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                  >
                    <div className="flex-shrink-0 relative z-10">
                      <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg">
                        {item.year}
                      </div>
                    </div>
                    <Card className="flex-1 p-6 hover-scale">
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-center">Why Choose Us?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3 text-primary">Global Network</h3>
                <p className="text-muted-foreground">We maintain strong relationships with suppliers, manufacturers, and distributors across multiple countries, ensuring you have access to the best products and markets.</p>
              </Card>
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3 text-primary">Industry Expertise</h3>
                <p className="text-muted-foreground">Our team possesses deep knowledge of international trade regulations, customs procedures, and market dynamics, saving you time and reducing risks.</p>
              </Card>
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3 text-primary">End-to-End Solutions</h3>
                <p className="text-muted-foreground">From sourcing to delivery, we handle every aspect of your international trade needs, allowing you to focus on your core business.</p>
              </Card>
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3 text-primary">Competitive Pricing</h3>
                <p className="text-muted-foreground">Our established relationships and efficient processes enable us to offer competitive rates without compromising on quality.</p>
              </Card>
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3 text-primary">Reliable Service</h3>
                <p className="text-muted-foreground">We pride ourselves on timely deliveries, transparent communication, and consistent quality that you can depend on.</p>
              </Card>
              <Card className="p-6 hover-scale">
                <h3 className="text-xl font-bold mb-3 text-primary">Compliance Assurance</h3>
                <p className="text-muted-foreground">We stay updated with international trade laws and regulations, ensuring all your transactions are fully compliant.</p>
              </Card>
            </div>

            <h3 className="text-3xl font-bold mb-12 text-center">Key Performance Metrics</h3>
            <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              {[
                { number: "98", suffix: "%", title: "On-Time Delivery", desc: "Industry-leading reliability" },
                { number: "24", suffix: "/7", title: "Customer Support", desc: "Always here when you need us" },
                { number: "100", suffix: "%", title: "Compliance", desc: "Full regulatory compliance" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-5xl font-bold text-primary mb-4">
                    {stat.number}{stat.suffix}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{stat.title}</h3>
                  <p className="text-muted-foreground">{stat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
