"use client";

import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Activity } from "lucide-react";

const features = [
  {
    icon: <Dumbbell className="w-12 h-12 text-primary" />,
    title: "Modern Equipment",
    description: "Access state-of-the-art machines and free weights designed for optimal muscle growth and performance."
  },
  {
    icon: <Activity className="w-12 h-12 text-primary" />,
    title: "Personal Training",
    description: "Work with certified trainers to build a customized plan that aligns with your specific fitness goals."
  },
  {
    icon: <HeartPulse className="w-12 h-12 text-primary" />,
    title: "24/7 Access",
    description: "Train on your schedule. Our doors are open around the clock so you never miss a workout."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Why Choose <span className="text-primary">FitLife</span>
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors duration-300 group"
            >
              <div className="bg-black w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-800 group-hover:border-primary">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
