"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";

export default function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      const heightInMeters = parseFloat(height) / 100;
      const bmiValue = parseFloat(weight) / (heightInMeters * heightInMeters);
      setBmi(parseFloat(bmiValue.toFixed(1)));

      if (bmiValue < 18.5) setCategory("Underweight");
      else if (bmiValue >= 18.5 && bmiValue <= 24.9) setCategory("Normal Weight");
      else if (bmiValue >= 25 && bmiValue <= 29.9) setCategory("Overweight");
      else setCategory("Obese");
    }
  };

  return (
    <section id="bmi" className="py-24 bg-black border-b border-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900/50 rounded-3xl p-8 md:p-12 border border-gray-800">
          <div className="text-center mb-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4"
            >
              Calculate Your <span className="text-primary">BMI</span>
            </motion.h2>
            <p className="text-gray-400">Find out your body mass index to track your fitness journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <form onSubmit={calculateBMI} className="space-y-6">
              <div>
                <label className="block text-gray-400 mb-2 font-medium">Weight (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 70"
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 font-medium">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 175"
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Calculate Now
              </button>
            </form>

            <div className="bg-black p-8 rounded-2xl border border-gray-800 text-center h-full flex flex-col justify-center">
              {bmi ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p className="text-gray-400 mb-2 font-bold uppercase tracking-wider">Your BMI is</p>
                  <div className="text-7xl font-black text-primary mb-4 drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]">{bmi}</div>
                  <div className={`text-2xl font-black px-6 py-3 rounded-full inline-block ${
                    category === 'Normal Weight' ? 'bg-green-500/20 text-green-400' : 
                    category === 'Underweight' ? 'bg-yellow-500/20 text-yellow-400' : 
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {category}
                  </div>
                </motion.div>
              ) : (
                <div className="text-gray-500">
                  <Dumbbell className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p>Enter your details to see the result</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
