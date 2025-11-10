import { motion } from "framer-motion";
import { ClipboardList, PackageSearch, Package, Truck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Initial Consultation",
    description: "We start with a detailed consultation to understand your specific logistics needs and requirements for seamless service delivery."
  },
  {
    number: "02",
    icon: PackageSearch,
    title: "Inventory Management",
    description: "Every item is meticulously logged into our advanced management system with real-time tracking and detailed documentation."
  },
  {
    number: "03",
    icon: Package,
    title: "Packaging & Distribution",
    description: "Professional packing using premium materials ensures your cargo arrives safely, with proper labeling and handling throughout the journey."
  },
  {
    number: "04",
    icon: Truck,
    title: "Transportation Process",
    description: "We select the optimal route and transport method, continuously monitoring your shipment until successful delivery confirmation."
  }
];

const ProcessSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">Working Process</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Our Seamless Moving <span className="text-primary">Process.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                <div className="text-center">
                  {/* Number Badge */}
                  <motion.div
                    className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary text-white mb-6 shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <span className="text-2xl font-bold">{step.number}</span>
                    {/* Icon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Icon className="w-8 h-8" />
                    </div>
                  </motion.div>

                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector line (except last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gray-200">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: "0%" }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
