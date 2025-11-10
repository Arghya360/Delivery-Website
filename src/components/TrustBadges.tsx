import { Trophy, Clock, CheckCircle, Shield, Award, Users } from "lucide-react";
import { motion } from "framer-motion";

const badges = [
  {
    icon: Trophy,
    title: "500+ Tournaments",
    description: "Successfully Served",
    stat: "🎾"
  },
  {
    icon: Users,
    title: "5,000+ Clubs",
    description: "Trust Our Service",
    stat: "🏆"
  },
  {
    icon: Award,
    title: "50+ Countries",
    description: "Global Tennis Network",
    stat: "🌍"
  },
  {
    icon: CheckCircle,
    title: "98% Match-Ready",
    description: "On-Time Delivery",
    stat: "⚡"
  },
  {
    icon: Clock,
    title: "24/7 Match Support",
    description: "Tournament Assistance",
    stat: "📞"
  },
  {
    icon: Shield,
    title: "Full Equipment Insurance",
    description: "Premium Coverage",
    stat: "🔒"
  }
];

const TrustBadges = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white border-y border-[hsl(var(--tennis-green))]/10">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[hsl(var(--tennis-green))] font-semibold text-sm tracking-wider uppercase">
              Game, Set, Match
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-2">
              Championship Numbers
            </h2>
            <p className="text-muted-foreground">
              Trusted by tennis professionals worldwide
            </p>
          </motion.div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[hsl(var(--tennis-green))]/10 to-[hsl(var(--court-blue))]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-10 h-10 text-[hsl(var(--tennis-green))]" />
                  </div>
                  <div className="absolute -top-1 -right-1 text-2xl">
                    {badge.stat}
                  </div>
                </div>
                <h4 className="font-bold text-sm mb-1 group-hover:text-[hsl(var(--tennis-green))] transition-colors">
                  {badge.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {badge.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
