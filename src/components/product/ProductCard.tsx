'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Star, Eye } from 'lucide-react';
import { formatCurrency, calculateDiscount } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        whileHover={{ y: -8 }}
        className="group"
      >
        <Card className="overflow-hidden border-0 shadow-lg transition-shadow hover:shadow-xl">
          <div className="relative aspect-square overflow-hidden bg-gray-100">
            {/* Badges */}
            <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
              {product.badge && (
                <Badge
                  variant={product.badge === 'Sale' ? 'destructive' : 'default'}
                  className="w-fit"
                >
                  {product.badge}
                </Badge>
              )}
              {discount > 0 && (
                <Badge variant="secondary" className="w-fit">
                  -{discount}%
                </Badge>
              )}
            </div>

            {/* Wishlist Button */}
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-3 top-3 z-10 opacity-0 transition-opacity group-hover:opacity-100"
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>

            {/* Product Image */}
            <Link href={`/product/${product.id}`}>
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </Link>

            {/* Quick Actions - Shows on hover */}
            <div className="absolute bottom-0 left-0 right-0 flex gap-2 p-3 translate-y-full transition-transform group-hover:translate-y-0">
              <Button 
                className="flex-1 rounded-none" 
                size="sm"
                onClick={() => setQuickViewOpen(true)}
              >
                <Eye className="h-4 w-4 mr-2" />
                Quick View
              </Button>
              <Link href={`/product/${product.id}`} className="flex-1">
                <Button variant="secondary" className="w-full rounded-none" size="sm">
                  Full Details
                </Button>
              </Link>
            </div>
          </div>

          <CardContent className="p-4">
            <div className="space-y-2">
              {/* Brand */}
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                {product.brand}
              </p>

              {/* Product Name */}
              <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold leading-tight line-clamp-2 hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </Link>

              {/* Rating */}
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-xs text-muted-foreground">
                  ({product.reviewCount})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Available Sizes Preview */}
              <div className="flex gap-1 flex-wrap">
                {product.sizes.slice(0, 4).map((size) => (
                  <div
                    key={size}
                    className="h-6 w-6 flex items-center justify-center border rounded text-xs"
                  >
                    {size}
                  </div>
                ))}
                {product.sizes.length > 4 && (
                  <div className="h-6 px-2 flex items-center justify-center border rounded text-xs text-muted-foreground">
                    +{product.sizes.length - 4}
                  </div>
                )}
              </div>

              {/* Stock Status */}
              {!product.inStock && (
                <Badge variant="secondary" className="w-full justify-center">
                  Out of Stock
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <QuickViewModal
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
}