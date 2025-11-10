import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Headphones, Clock } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop"
                alt="Professional Truck Driver"
                className="w-full h-[600px] object-cover"
              />
            </div>
            
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold">15+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">About Us</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 leading-tight">
              Driven by Trust, Powered<br />
              by <span className="text-primary">Experience.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              With over 15 years of excellence in the logistics industry, we've built a reputation for reliability, efficiency, and customer satisfaction. Our team of dedicated professionals works around the clock to ensure your cargo reaches its destination safely and on time.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 border-none shadow-md hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Headphones className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold mb-2">Warehouse Service</h4>
                <p className="text-sm text-muted-foreground">
                  Secure storage facilities with state-of-the-art inventory management.
                </p>
              </Card>

              <Card className="p-6 border-none shadow-md hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold mb-2">24/7 Online Support</h4>
                <p className="text-sm text-muted-foreground">
                  Round-the-clock customer service to address all your logistics needs.
                </p>
              </Card>
            </div>

            {/* Testimonial */}
            <Card className="p-6 bg-gradient-to-br from-gray-50 to-white border-none shadow-lg mb-8">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop"
                  alt="Chris Kowalsi"
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                />
                <div className="flex-1">
                  <h4 className="font-bold mb-1">Chris Kowalsi</h4>
                  <p className="text-sm text-muted-foreground mb-2">CEO, Founder</p>
                  <div className="h-1 w-20 bg-primary rounded-full" />
                </div>
                <img
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=60&h=40&fit=crop"
                  alt="Signature"
                  className="w-20 h-10 object-contain grayscale opacity-50"
                />
              </div>
            </Card>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Learn More
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
