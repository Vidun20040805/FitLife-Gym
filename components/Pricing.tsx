"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "Rs. 5,500",
    period: "/mo",
    features: ["Access to gym equipment", "Locker room access", "1 Group class per month", "Free Wi-Fi"],
    popular: false
  },
  {
    name: "Pro",
    price: "Rs. 10,500",
    period: "/mo",
    features: ["All Basic features", "Unlimited group classes", "2 Personal training sessions", "Nutrition consultation"],
    popular: true
  },
  {
    name: "Elite",
    price: "Rs. 15,500",
    period: "/mo",
    features: ["All Pro features", "Unlimited personal training", "Spa & Sauna access", "Monthly fitness assessment"],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Membership <span className="text-primary">Plans</span>
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative bg-gray-900/50 p-8 rounded-3xl border ${
                plan.popular ? 'border-primary shadow-[0_0_30px_rgba(225,29,72,0.15)] transform md:-translate-y-4' : 'border-gray-800'
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-black text-white">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-4 rounded-full font-bold transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-primary hover:bg-primary-hover text-white shadow-[0_0_20px_rgba(225,29,72,0.4)]' 
                    : 'bg-gray-800 hover:bg-gray-700 text-white'
                }`}
              >
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
