import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Container Port Background */}
      <div className="absolute inset-0 z-0">
        {/* Background Image - Container Port */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070')`
          }}
        />
        
        {/* Lighter Gradient Overlay for Visibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--tennis-green))]/70 via-[hsl(var(--court-blue))]/60 to-[hsl(var(--dark-bg))]/70 z-10" />
      </div>

      {/* Tennis Court Grid Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-20 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tennis Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
          >
            <div className="w-3 h-3 rounded-full bg-[hsl(var(--energy-orange))] animate-pulse" />
            <span className="text-white text-sm font-medium">🎾 Professional Tennis Logistics</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ace Your Delivery,{" "}
            <span className="bg-gradient-to-r from-[hsl(var(--energy-orange))] to-[hsl(var(--accent))] bg-clip-text text-transparent">
              Every Time
            </span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Professional sports equipment transport serving tennis clubs, tournaments, and players nationwide. Your gear, match-ready, guaranteed.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/contact">
              <Button size="lg" className="bg-[hsl(var(--energy-orange))] hover:bg-[hsl(var(--energy-orange))]/90 text-white px-8 py-6 text-lg group">
                Get Instant Quote
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-white text-black hover:bg-white hover:text-[hsl(var(--tennis-green))] px-8 py-6 text-lg">
                Our Services
              </Button>
            </Link>
          </motion.div>

          {/* Trust Stats - Tennis Themed */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={500} suffix="+" />
              </div>
              <div className="text-white/80 text-sm">Tournaments Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={5000} suffix="+" />
              </div>
              <div className="text-white/80 text-sm">Clubs Trust Us</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={50} suffix="+" />
              </div>
              <div className="text-white/80 text-sm">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={98} suffix="%" />
              </div>
              <div className="text-white/80 text-sm">Match-Ready On-Time</div>
            </div>
          </motion.div>
        </div>

        {/* Floating Info Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 right-8 hidden lg:block"
        >
          <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[hsl(var(--energy-orange))] flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-lg mb-1">Match Point Guarantee</div>
                <div className="text-white/70 text-sm">Your equipment arrives before match start</div>
                <div className="mt-2 text-[hsl(var(--energy-orange))] font-semibold text-sm">
                  ⚡ Express tournament delivery available
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
