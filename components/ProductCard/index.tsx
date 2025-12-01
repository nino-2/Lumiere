"use client"
import { ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import React from 'react'

interface ProductCardProps  {
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
}
const ProductCard = ({ name, price, originalPrice, image, rating, reviews }: ProductCardProps) => {
  return (
     <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 mb-4">
        <div className='w-full h-[320px]'>
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
         </div>
        <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-900 hover:text-white">
          <ShoppingCart className="w-5 h-5" />
        </button>
        {originalPrice && (
          <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full">
            Sale
          </div>
        )}
      </div>
      <div className="space-y-2">
        <h3 className="text-gray-900 group-hover:text-pink-600 transition-colors">
          {name}
        </h3>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-gray-500">({reviews})</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-900">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="text-gray-400 line-through">${originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard