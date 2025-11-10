import { Card } from "@/components/ui/card";
import { Truck, Package, Plane, Ship, Warehouse, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import truckImage from "@/assets/truck-transport.jpg";
import warehouseImage from "@/assets/warehouse.jpg";
import airFreightImage from "@/assets/air-freight.jpg";

const services = [
  {
    icon: Truck,
    title: "Road Freight",
    description: "Comprehensive trucking services across the nation with real-time tracking."
  },
  {
    icon: Ship,
    title: "Ocean Freight",
    description: "Global ocean shipping solutions for businesses of all sizes."
  },
  {
    icon: Plane,
    title: "Air Freight",
    description: "Fast and secure air cargo services worldwide."
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description: "Safe and secure storage solutions for your inventory."
  },
  {
    icon: Package,
    title: "Supply Chain",
    description: "End-to-end supply chain management and optimization."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer service for all your needs."
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">Services</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Our Trusted <span className="text-primary">Logistics Services</span>
          </h2>
        </div>

        {/* Featured Services with Images and Enhanced Hover Effects */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={truckImage} 
                  alt="Road Freight" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <motion.div 
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Truck className="text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3">Road Freight</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Door-to-door delivery services with flexible scheduling and competitive rates.
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={warehouseImage} 
                  alt="Warehousing" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <motion.div 
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Warehouse className="text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3">Warehousing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Modern facilities with climate control and advanced inventory management.
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={airFreightImage} 
                  alt="Air Freight" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <motion.div 
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Plane className="text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3">Air Freight</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Express air cargo services for time-sensitive shipments worldwide.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* All Services Grid - Consolidated to 6 Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={index} 
                className="flex gap-4 items-start p-4 rounded-lg hover:bg-muted/50 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.div 
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Icon className="text-primary w-6 h-6" />
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
