"use client"
import { ArrowRight, Award, Sparkles, Users } from 'lucide-react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import React, { useEffect } from 'react'



const HeroSection = () => {
  const leftVariants = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1 }
}

const rightVariants = {
  hidden: { x: 100, opacity: 0 },
  visible: { x: 0, opacity: 1 }
}

const controls = useAnimation();
const [ref, inView] = useInView({
  triggerOnce: true,
  threshold: 0.2,
});

useEffect(() => {
  if (inView) controls.start("visible");
}, [inView]);

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-pink-50 via-white to-purple-50 pt-16 md:pt-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}

          <motion.div
          ref={ref}
          animate={controls}
          initial="hidden"
          transition={{ duration: 0.8, ease: "easeOut" }}
          variants={leftVariants}
           className="text-center lg:text-left order-2 lg:order-1">

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-pink-200 rounded-full mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span className="text-pink-600">New Collection 2025</span>
            </div>
            <h2 className="mb-6 leading-tight text-base font-normal lg:text-xl lg:font-semibold">
              Discover Your Natural Glow
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 text-xs lg:text-lg">
              Experience the perfect blend of nature and science with our luxury skincare collection. 
              Crafted with premium ingredients to reveal your skin's true radiance.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 justify-center lg:justify-start mb-1">
                  <Award className="w-5 h-5 text-pink-500" />
                  <p className="text-gray-900">100%</p>
                </div>
                <p className="text-gray-600">Natural</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 justify-center lg:justify-start mb-1">
                  <Users className="w-5 h-5 text-pink-500" />
                  <p className="text-gray-900">50K+</p>
                </div>
                <p className="text-gray-600">Customers</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center gap-2 justify-center lg:justify-start mb-1">
                  <Sparkles className="w-5 h-5 text-pink-500" />
                  <p className="text-gray-900">4.9/5</p>
                </div>
                <p className="text-gray-600">Rating</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2 cursor-pointer">
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-all cursor-pointer">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Hero Image */}

          <motion.div
           ref={ref}
           animate={controls}
           initial="hidden"
           variants={rightVariants}
           transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
           className="relative order-1 lg:order-2">

            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className=' w-full h-[500px] lg:h-[650px]'>
                <Image
                  src="https://images.unsplash.com/photo-1739980296455-3f8d6051ca20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3MlMjBza2luY2FyZXxlbnwxfHx8fDE3NjQxMjM5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Luxury Skincare Products"
                  fill
                  className=" object-cover  "
                />
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Floating Badge - Top Right */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-pink-500 to-purple-500 text-white rounded-2xl shadow-xl p-6 rotate-3 hover:rotate-0 transition-transform">
                <p className="text-sm opacity-90">Up to</p>
                <p className="text-3xl">30%</p>
                <p className="text-sm opacity-90">OFF</p>
              </div>
              
              {/* Floating Card - Bottom Left */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 max-w-[240px] hover:scale-105 transition-transform">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900">Premium Quality</p>
                    <p className="text-gray-500">Certified Organic</p>
                  </div>
                </div>
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-300 to-purple-300 border-2 border-white" />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs text-gray-600">
                    +45K
                  </div>
                </div>
              </div>
              
              {/* Decorative Circle */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-pink-200 rounded-full opacity-50" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection