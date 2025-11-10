import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const skills = [
  { name: "Advanced Logistics Planning", progress: 95 },
  { name: "Real-Time Tracking Systems", progress: 88 },
  { name: "Secure Warehousing", progress: 92 },
  { name: "Customer-Centric Support", progress: 98 }
];

const SkillsSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">Our Skills</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 leading-tight">
              Skills That Keep Your<br />
              Business <span className="text-primary">Moving.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              In the dynamic logistics industry, we bring together expert account management and cutting-edge technology to keep your business on the move and ahead of the competition.
            </p>

            <div className="space-y-6 mb-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-sm">{skill.name}</span>
                    <span className="text-primary font-bold">{skill.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              Meet Our Team
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>

          {/* Right - Truck Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop"
                alt="Logistics Truck"
                className="w-full rounded-2xl shadow-2xl"
              />
              {/* Decorative arrows */}
              <div className="absolute top-10 -right-10 text-gray-300 hidden lg:block">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                  <path d="M20 60L100 60M100 60L85 45M100 60L85 75" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M20 40L100 40M100 40L85 25M100 40L85 55" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M20 80L100 80M100 80L85 65M100 80L85 95" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
