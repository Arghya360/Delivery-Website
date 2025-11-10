import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Package, Truck, CheckCircle, HelpCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const TrackingSection = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  const { toast } = useToast();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      setIsTracking(true);
      toast({
        title: "Tracking your shipment...",
        description: "Retrieving real-time location data"
      });
      setTimeout(() => setIsTracking(false), 2000);
    } else {
      toast({
        title: "Please enter a tracking number",
        variant: "destructive"
      });
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-[#0D47A1] via-[#1565C0] to-[#1A237E] relative overflow-hidden">
      {/* Subtle World Map Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </div>

      {/* Floating Background Elements */}
      <motion.div
        className="absolute top-20 left-10 opacity-15"
        animate={{ x: [0, 100, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Truck className="w-16 h-16 text-white" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-20 opacity-15"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      >
        <Package className="w-12 h-12 text-white" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            {/* Top Icon with Pulse Effect */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-20 h-20 rounded-full border-2 border-white"></div>
                </motion.div>
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <MapPin className="w-10 h-10 text-white" />
                </div>
              </div>
            </div>
            
            {/* Live Tracking Badge */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-white text-xs uppercase font-semibold tracking-wider">LIVE TRACKING</span>
            </div>
            
            {/* Main Headline */}
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
              Track Your Shipment
            </h2>
            <h2 className="text-5xl md:text-6xl font-bold text-[#FF6B35] mb-6 leading-tight">
              In Real-Time
            </h2>
            
            {/* Subheadline */}
            <p className="text-white/90 text-xl mb-6 max-w-3xl mx-auto leading-relaxed">
              Monitor your cargo's journey from pickup to delivery with live GPS tracking and automated status updates
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Real-time updates</span>
              </div>
              <div className="w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Secure tracking</span>
              </div>
              <div className="w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>24/7 monitoring</span>
              </div>
            </div>
          </div>

          {/* Tracking Form Container */}
          <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-6 shadow-2xl mb-8 max-w-3xl mx-auto">
            <form onSubmit={handleTrack} className="space-y-4">
              {/* Input Field */}
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Enter tracking number (e.g., TL-2024-12345)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="h-16 pl-14 pr-4 text-lg border-2 border-gray-200 rounded-2xl focus:border-blue-500 transition-colors"
                />
              </div>
              
              {/* Track Button */}
              <Button 
                type="submit"
                size="lg"
                disabled={isTracking}
                className="w-full h-16 bg-gradient-to-r from-[#FF6B35] to-[#F7931E] hover:from-[#FF6B35]/90 hover:to-[#F7931E]/90 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <Search className="w-5 h-5 mr-2" />
                {isTracking ? "Tracking..." : "Track Shipment"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
            
            {/* Helper Text */}
            <p className="text-center text-sm text-gray-600 mt-4">
              Don't have a tracking number?{" "}
              <a href="/contact" className="text-blue-600 hover:underline font-medium">
                Contact support
              </a>
            </p>
          </div>

          {/* Journey Preview Visualization */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              {/* Step 1: Pickup */}
              <div className="text-center flex-1">
                <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-3 relative">
                  <Package className="w-8 h-8 text-white" />
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="text-white font-semibold text-base mb-1">Pickup</div>
                <div className="text-white/70 text-sm">Origin</div>
              </div>
              
              {/* Connecting Line */}
              <div className="flex-1 px-6">
                <div className="relative h-1 bg-white/20 rounded-full overflow-hidden">
                  <motion.div 
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-400 to-blue-500"
                    initial={{ width: "0%" }}
                    animate={{ width: isTracking ? "100%" : "50%" }}
                    transition={{ duration: 2 }}
                  />
                  {isTracking && (
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg"
                      animate={{ x: [0, '100%'] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>
              </div>

              {/* Step 2: In Transit */}
              <div className="text-center flex-1">
                <motion.div
                  className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-3 relative"
                  animate={{ scale: isTracking ? [1, 1.1, 1] : 1 }}
                  transition={{ duration: 1.5, repeat: isTracking ? Infinity : 0 }}
                >
                  <Truck className="w-8 h-8 text-white" />
                  {isTracking && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-blue-300"
                      animate={{ scale: [1, 1.3], opacity: [0.8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </motion.div>
                <div className="text-white font-semibold text-base mb-1">In Transit</div>
                <div className="text-white/70 text-sm">Current</div>
              </div>

              {/* Connecting Line */}
              <div className="flex-1 px-6">
                <div className="relative h-1 bg-white/20 rounded-full"></div>
              </div>

              {/* Step 3: Delivery */}
              <div className="text-center flex-1">
                <div className="w-16 h-16 rounded-full border-2 border-white/40 flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-8 h-8 text-white/60" />
                </div>
                <div className="text-white font-semibold text-base mb-1">Delivery</div>
                <div className="text-white/70 text-sm">Destination</div>
              </div>
            </div>
            
            <p className="text-white/75 text-sm text-center italic">
              Enter your tracking number above to see your shipment's exact location
            </p>
          </div>

          {/* Support Section */}
          <div className="text-center mt-8 flex items-center justify-center gap-3">
            <HelpCircle className="w-5 h-5 text-white/70" />
            <span className="text-white/80 text-base">Need help?</span>
            <a 
              href="/contact" 
              className="text-white font-semibold underline hover:text-[#FF6B35] transition-colors flex items-center gap-1"
            >
              Contact our support team
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrackingSection;
