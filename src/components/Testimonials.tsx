import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Star, CheckCircle, Building2, TrendingUp, Package, Calendar } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "James Rodriguez",
    company: "Global Distribution Solutions",
    companyLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=120&h=120&fit=crop",
    role: "Supply Chain Director",
    industry: "E-commerce • Distribution",
    location: "Phoenix, AZ",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    rating: 5,
    text: "We run 12 distribution centers across 8 states. TransportLogistic has never missed a delivery deadline. Their real-time tracking system means we can focus on our customers, not the logistics. The reliability and transparency give us complete peace of mind.",
    badge: "Verified Partner",
    partnerSince: "2021",
    shipments: "200+",
    onTimeRate: "100%",
    benefits: ["100% On-Time Delivery", "Multi-State Coverage", "Real-Time Tracking"]
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    company: "MedSupply Healthcare",
    companyLogo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=120&h=120&fit=crop",
    role: "Operations Manager",
    industry: "Healthcare • Medical Supplies",
    location: "Boston, MA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    rating: 5,
    text: "From sensitive medical equipment to critical supplies, they handle everything with precision and care. Their temperature-controlled logistics and regulatory compliance expertise make them our trusted partner. Response time is phenomenal.",
    badge: "Verified Partner",
    partnerSince: "2020",
    shipments: "350+",
    onTimeRate: "99%",
    benefits: ["Temperature Control", "Regulatory Compliance", "24/7 Support"]
  },
  {
    id: 3,
    name: "Michael Chen",
    company: "AutoParts Direct",
    companyLogo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&h=120&fit=crop",
    role: "Logistics Manager",
    industry: "Automotive • Manufacturing",
    location: "Detroit, MI",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    rating: 5,
    text: "Managing logistics for heavy automotive parts across the country used to be complex. TransportLogistic's specialized handling and tracking capabilities have transformed our operations. Their team truly understands industrial shipping requirements.",
    badge: "Verified Partner",
    partnerSince: "2019",
    shipments: "500+",
    onTimeRate: "98%",
    benefits: ["Heavy Equipment Handling", "Nationwide Network", "Custom Solutions"]
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 bg-[#F5F7FA] relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#E3F2FD] text-[#1565C0] px-4 py-2 rounded-full text-xs uppercase font-bold tracking-wider mb-6">
            <Star className="w-4 h-4 text-[#FF6B35]" />
            CLIENT SUCCESS STORIES
          </div>

          {/* Main Headline */}
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-[#1A1A1A]">Trusted by Businesses</span>
            <br />
            <span className="text-[#1565C0]">Worldwide</span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
            See how companies across industries rely on TransportLogistic for their critical shipments
          </p>

          {/* Trust Statistics */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12">
            <div className="text-center">
              <Building2 className="w-8 h-8 text-[#1565C0] mx-auto mb-2" />
              <div className="text-3xl font-bold text-[#1A1A1A]">500+</div>
              <div className="text-sm text-[#6B7280]">Active Clients</div>
            </div>
            <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
            <div className="text-center">
              <Star className="w-8 h-8 text-[#FF6B35] mx-auto mb-2" />
              <div className="text-3xl font-bold text-[#1A1A1A]">4.9/5</div>
              <div className="text-sm text-[#6B7280]">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-[#4CAF50] mx-auto mb-2" />
              <div className="text-3xl font-bold text-[#1A1A1A]">98%</div>
              <div className="text-sm text-[#6B7280]">Satisfaction Rate</div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-6xl mx-auto mb-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
                <div className="grid md:grid-cols-[35%_65%] gap-12">
                  {/* Left Column - Company Info */}
                  <div className="space-y-6">
                    {/* Company Logo */}
                    <div className="w-32 h-32 bg-[#F9FAFB] rounded-2xl shadow-md flex items-center justify-center mx-auto md:mx-0 overflow-hidden">
                      <img 
                        src={currentTestimonial.companyLogo} 
                        alt={currentTestimonial.company}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Company Details */}
                    <div className="text-center md:text-left">
                      <h3 className="text-xl font-semibold text-[#1F2937] mb-2">
                        {currentTestimonial.company}
                      </h3>
                      <p className="text-sm text-[#6B7280] mb-3">
                        {currentTestimonial.industry}
                      </p>
                      <div className="inline-flex items-center gap-2 bg-[#F3F4F6] px-3 py-2 rounded-xl text-sm">
                        <span className="text-gray-600">📍 {currentTestimonial.location}</span>
                      </div>
                    </div>

                    {/* Verification Badge */}
                    <div className="bg-[#E3F2FD] rounded-xl p-3 flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#1565C0] flex-shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-[#1565C0]">
                          {currentTestimonial.badge}
                        </div>
                        <div className="text-xs text-[#1565C0]/70">
                          Since {currentTestimonial.partnerSince}
                        </div>
                      </div>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#E3F2FD] rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-[#1565C0]">
                          {currentTestimonial.shipments}
                        </div>
                        <div className="text-xs text-[#6B7280] mt-1">Shipments</div>
                      </div>
                      <div className="bg-[#F0FDF4] rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-[#4CAF50]">
                          {currentTestimonial.onTimeRate}
                        </div>
                        <div className="text-xs text-[#6B7280] mt-1">On-Time</div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Testimonial Content */}
                  <div className="space-y-6">
                    {/* Star Rating */}
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#FFC107] text-[#FFC107]" />
                      ))}
                      <span className="text-sm text-[#6B7280] ml-2">(5.0/5.0)</span>
                    </div>

                    {/* Quote Mark */}
                    <div className="relative">
                      <span className="absolute -top-4 -left-2 text-8xl text-[#1565C0]/10 font-serif leading-none">
                        "
                      </span>
                    </div>

                    {/* Quote Text */}
                    <blockquote className="relative pl-6 border-l-4 border-[#1565C0]">
                      <p className="text-xl md:text-2xl text-[#2C3E50] leading-relaxed italic font-serif">
                        {currentTestimonial.text}
                      </p>
                    </blockquote>

                    {/* Author Section */}
                    <div className="flex items-center gap-4 pt-6">
                      <img 
                        src={currentTestimonial.image} 
                        alt={currentTestimonial.name}
                        className="w-16 h-16 rounded-full border-3 border-[#1565C0] shadow-md object-cover"
                      />
                      <div className="flex-1">
                        <div className="text-lg font-semibold text-[#1F2937]">
                          {currentTestimonial.name}
                        </div>
                        <div className="text-sm text-[#6B7280]">
                          {currentTestimonial.role}
                        </div>
                        <div className="text-sm text-[#1565C0] underline">
                          {currentTestimonial.company}
                        </div>
                      </div>
                    </div>

                    {/* Key Benefits Tags */}
                    <div className="flex flex-wrap gap-3 pt-4">
                      {currentTestimonial.benefits.map((benefit, index) => (
                        <Badge 
                          key={index} 
                          className="bg-[#F0FDF4] text-[#166534] px-4 py-2 rounded-xl border-none text-sm font-medium"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all rounded-full ${
                  index === currentIndex
                    ? "w-8 h-3 bg-[#1565C0]"
                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Partner Logos Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-xs uppercase font-bold tracking-wider text-[#6B7280] mb-8">
            TRUSTED BY INDUSTRY LEADERS
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-bold text-gray-400">Global Logistics Inc</div>
            <div className="text-2xl font-bold text-gray-400">Supply Chain Pro</div>
            <div className="text-2xl font-bold text-gray-400">ShipFast Network</div>
            <div className="text-2xl font-bold text-gray-400">Cargo Masters</div>
            <div className="text-2xl font-bold text-gray-400">Express Freight</div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20"
        >
          <Card className="bg-gradient-to-r from-[#1565C0] to-[#0D47A1] rounded-3xl shadow-2xl p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Ready to Join Our Success Stories?
                </h3>
                <p className="text-lg text-white/90">
                  Get a custom quote for your logistics needs
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <button className="bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-3">
                  <Calendar className="w-5 h-5" />
                  Request a Quote
                </button>
                <a href="#" className="text-white text-sm underline hover:text-white/80 transition-colors flex items-center justify-center gap-2">
                  <Package className="w-4 h-4" />
                  Download Case Studies
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 mt-8 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                No commitment required
              </div>
              <div className="hidden md:block w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                15-minute consultation
              </div>
              <div className="hidden md:block w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                100% confidential
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
