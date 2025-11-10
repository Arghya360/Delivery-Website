import { Shield, Clock, Globe2, Headphones, TrendingUp, Award } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "./ui/card";

const features = [
  {
    icon: Shield,
    title: "Secure & Insured",
    description: "Full insurance coverage for all shipments with 24/7 cargo tracking and monitoring."
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "98% on-time delivery rate with real-time tracking and proactive communication."
  },
  {
    icon: Globe2,
    title: "Global Network",
    description: "Operating in 50+ countries with strategic partnerships across all continents."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support team ready to assist with any queries."
  },
  {
    icon: TrendingUp,
    title: "Cost Effective",
    description: "Competitive pricing with transparent fees and no hidden charges."
  },
  {
    icon: Award,
    title: "ISO Certified",
    description: "ISO 9001:2015 certified quality management systems ensuring excellence."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Trusted Logistics Partner
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We combine cutting-edge technology with decades of expertise to deliver unparalleled logistics solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/20">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
