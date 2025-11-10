import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { Package, Users, Globe, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Package,
    end: 500,
    suffix: "+",
    label: "Projects Completed",
    color: "text-blue-500"
  },
  {
    icon: Users,
    end: 5000,
    suffix: "+",
    label: "Happy Clients",
    color: "text-green-500"
  },
  {
    icon: Globe,
    end: 50,
    suffix: "+",
    label: "Countries Served",
    color: "text-purple-500"
  },
  {
    icon: TrendingUp,
    end: 98,
    suffix: "%",
    label: "On-Time Delivery",
    color: "text-orange-500"
  }
];

const Statistics = () => {
  return (
    <section className="py-20 bg-[hsl(var(--dark-bg))] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
            Our Achievements
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Numbers Speak For Themselves
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Years of dedication and commitment to excellence reflected in our milestones.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm mb-6">
                  <Icon className={`w-10 h-10 ${stat.color}`} />
                </div>
                <div className="text-5xl md:text-6xl font-bold mb-2 text-primary">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                </div>
                <p className="text-white/80 text-lg font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
