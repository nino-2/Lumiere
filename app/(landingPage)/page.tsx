"use client"
import Animate from '@/components/animate'
import Feature from '@/components/feature'
import HeroSection from '@/components/hero'
import Newsletter from '@/components/newsletter'
import Product from '@/components/product'
import { motion } from 'framer-motion'
import React from 'react'

const HomePage = () => {
  
  return (
    <div>
     
       {/* Hero Section */}
      <HeroSection/>
      
      {/* Product Section */}     
       <Animate>
        <Product/>
       </Animate>
        
      {/* Feature Section */}
        <Animate>
         <Feature/>
        </Animate>

      {/* Newsletter Section */}
        <Animate>
         <Newsletter/>
        </Animate>
        

    </div>
  )
}

export default HomePage