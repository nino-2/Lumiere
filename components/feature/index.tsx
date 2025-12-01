"use client"
import { Heart, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import React from 'react'


const features = [
  {
    icon: Leaf,
    title: 'Natural Ingredients',
    description: 'Sourced from organic farms, free from harmful chemicals and parabens',
  },
  {
    icon: Heart,
    title: 'Cruelty-Free',
    description: 'Never tested on animals. Certified vegan and ethical beauty products',
  },
  {
    icon: Sparkles,
    title: 'Dermatologist Tested',
    description: 'Clinically proven formulas suitable for all skin types',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Guaranteed',
    description: '100% satisfaction guarantee with every purchase',
  },
];

const Feature = () => {
  return (
       <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-lg lg:text-2xl font-semibold">Why Choose Lumière</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We believe in beauty that's good for you and the planet
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-2xl mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

export default Feature