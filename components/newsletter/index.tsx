"use client"
import { Mail } from 'lucide-react'
import React from 'react'

const Newsletter = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-500 rounded-full mb-6">
          <Mail className="w-8 h-8" />
        </div>
        <h2 className="mb-4">Join Our Beauty Club</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Subscribe to get special offers, free giveaways, and exclusive beauty tips delivered to your inbox
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 rounded-full text-white border border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors whitespace-nowrap cursor-pointer"
          >
            Subscribe Now
          </button>
        </form>
        <p className="text-gray-400 mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}

export default Newsletter