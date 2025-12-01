"use client"
import React from 'react'
import ProductCard from '../ProductCard';

const products = [
  {
    id: 1,
    name: 'Radiance Serum',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHNlcnVtfGVufDF8fHx8MTc2NDA2Njk2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 248,
  },
  {
    id: 2,
    name: 'Luxe Makeup Palette',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1625093525885-282384697917?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBwYWxldHRlfGVufDF8fHx8MTc2NDA5ODc2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 189,
  },
  {
    id: 3,
    name: 'Velvet Lipstick Set',
    price: 45.00,
    originalPrice: 60.00,
    image: 'https://images.unsplash.com/photo-1665625771509-072025eb2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXBzdGljayUyMGJlYXV0eXxlbnwxfHx8fDE3NjQwODk3ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 312,
  },
  {
    id: 4,
    name: 'Natural Essence Cream',
    price: 72.00,
    image: 'https://images.unsplash.com/photo-1614267861476-0d129972a0f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwY29zbWV0aWNzfGVufDF8fHx8MTc2NDA2Nzc0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 421,
  },
  {
    id: 5,
    name: 'Hydrating Essence',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1621962728414-2bf391e9c8d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBwcm9kdWN0JTIwYm90dGxlfGVufDF8fHx8MTc2NDA5NTczMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 156,
  },
  {
    id: 6,
    name: 'Youth Restore Kit',
    price: 129.00,
    originalPrice: 159.00,
    image: 'https://images.unsplash.com/photo-1739980296455-3f8d6051ca20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3MlMjBza2luY2FyZXxlbnwxfHx8fDE3NjQxMjM5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 523,
  },
];

const Product = () => {
  return (
    <section id="products" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 font-semibold text-lg lg:text-2xl">Bestselling Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our most loved products, carefully curated to bring out your natural beauty
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-colors cursor-pointer">
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}

export default Product