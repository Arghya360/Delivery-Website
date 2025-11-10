import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Users, Backpack, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Trophy,
    title: "Tournament Logistics",
    description: "Complete equipment hauling for regional and national competitions",
    features: [
      "Multi-location coordination",
      "Time-critical delivery",
      "Setup assistance",
      "Post-event pickup"
    ],
    color: "from-[hsl(var(--energy-orange))] to-amber-500",
    badge: "Most Popular"
  },
  {
    icon: Users,
    title: "Club Equipment",
    description: "Reliable transport for tennis clubs and training facilities",
    features: [
      "Bulk equipment shipping",
      "Recurring deliveries",
      "Ball machine transport",
      "Court supplies"
    ],
    color: "from-[hsl(var(--court-blue))] to-blue-600",
    badge: "For Clubs"
  },
  {
    icon: Backpack,
    title: "Player Gear",
    description: "Individual racket bags and personal equipment delivery",
    features: [
      "Express shipping",
      "Tournament emergency delivery",
      "String & accessory restocking",
      "International shipping"
    ],
    color: "from-[hsl(var(--tennis-green))] to-emerald-600",
    badge: "Fast Delivery"
  }
];

const ServiceSelector = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Tennis Ball Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full border-4 border-[hsl(var(--tennis-green))]" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full border-4 border-[hsl(var(--court-blue))]" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-4 border-[hsl(var(--energy-orange))]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[hsl(var(--tennis-green))] font-semibold text-sm tracking-wider uppercase">
              Choose Your Court
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Championship Services for{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--tennis-green))] to-[hsl(var(--court-blue))] bg-clip-text text-transparent">
                Every Level
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From local clubs to Grand Slam tournaments, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group h-full p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-[hsl(var(--tennis-green))]/20 relative overflow-hidden">
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-[hsl(var(--energy-orange))] to-amber-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                      {service.badge}
                    </span>
                  </div>

                  {/* Icon with Gradient Background */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-[hsl(var(--tennis-green))] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--tennis-green))] mt-2 flex-shrink-0" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link to="/contact">
                    <Button 
                      className="w-full bg-gradient-to-r from-[hsl(var(--tennis-green))] to-[hsl(var(--court-blue))] hover:opacity-90 text-white group/btn"
                    >
                      Get Quote
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">
            Need custom tournament logistics? We handle events of all sizes
          </p>
          <Link to="/contact">
            <Button variant="outline" size="lg" className="border-[hsl(var(--tennis-green))] text-[hsl(var(--tennis-green))] hover:bg-[hsl(var(--tennis-green))] hover:text-white">
              Discuss Custom Solutions
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceSelector;
