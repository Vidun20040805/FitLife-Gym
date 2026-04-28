"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Chathura Perera",
    role: "Member for 2 years",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
    text: "FitLife completely transformed my approach to health. The trainers are exceptional and the community keeps me motivated every single day."
  },
  {
    name: "Imasha Siriwardena",
    role: "Member for 6 months",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    text: "The 24/7 access is a game-changer for my busy schedule. State-of-the-art equipment and a spotless environment make every workout great."
  },
  {
    name: "Nimal Rajapakse",
    role: "Member for 1 year",
    image: "https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?q=80&w=150&auto=format&fit=crop",
    text: "I joined for the modern equipment, but stayed for the incredible personal training. I've never felt stronger or more confident."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-black border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Client <span className="text-primary">Success</span>
          </motion.h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800"
            >
              <div className="flex text-primary mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-8 line-clamp-4">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-gray-700"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-primary text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
