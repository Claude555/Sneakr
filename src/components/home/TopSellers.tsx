'use client';

import { Product } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, TrendingUp, Flame } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface TopSellersProps {
  products: Product[];
}

export function TopSellers({ products }: TopSellersProps) {
  // Get top 6 products by rating and review count
  const topProducts = [...products]
    .sort((a, b) => {
      const scoreA = a.rating * a.reviewCount;
      const scoreB = b.rating * b.reviewCount;
      return scoreB - scoreA;
    })
    .slice(0, 6);

  return (
    <section className="py-16 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 font-semibold text-sm">
            <Flame className="h-4 w-4" />
            Top Sellers
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Most Popular Right Now
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Customer favorites that are flying off the shelves. Don't miss out on these bestsellers.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="group overflow-hidden border-2 hover:border-orange-200 transition-all hover:shadow-xl">
                <div className="relative">
                  {/* Rank Badge */}
                  <div className="absolute left-4 top-4 z-10">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">#{index + 1}</span>
                    </div>
                  </div>

                  {/* Trending Badge */}
                  <Badge className="absolute right-4 top-4 z-10 bg-green-500">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Trending
                  </Badge>

                  {/* Product Image */}
                  <Link href={`/product/${product.id}`}>
                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </Link>
                </div>

                <CardContent className="p-6 space-y-4">
                  {/* Brand */}
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {product.brand}
                  </p>

                  {/* Product Name */}
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-bold text-lg leading-tight line-clamp-2 hover:text-orange-600 transition-colors">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Rating & Reviews */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{product.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({product.reviewCount.toLocaleString()} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-orange-600">
                      {formatCurrency(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatCurrency(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <Link href={`/product/${product.id}`} className="block">
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="#all-products">
            <Button size="lg" variant="outline" className="border-orange-200 hover:bg-orange-50">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}