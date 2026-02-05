'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Star, Heart, Truck, Shield, RotateCcw, ShoppingCart } from 'lucide-react';
import { formatCurrency, calculateDiscount, cn } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const addItem = useCartStore((state) => state.addItem);

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }

    addItem(product, selectedSize, selectedColor.name);
    toast.success('Added to cart!', {
      description: `${product.name} - Size ${selectedSize}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Brand & Name */}
      <div>
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          {product.brand}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight lg:text-4xl">
          {product.name}
        </h1>
      </div>

      {/* Rating & Reviews */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                'h-5 w-5',
                i < Math.floor(product.rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              )}
            />
          ))}
        </div>
        <span className="text-sm font-medium">{product.rating}</span>
        <Separator orientation="vertical" className="h-4" />
        <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
          {product.reviewCount} Reviews
        </button>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold">{formatCurrency(product.price)}</span>
        {product.originalPrice && (
          <>
            <span className="text-xl text-muted-foreground line-through">
              {formatCurrency(product.originalPrice)}
            </span>
            <Badge variant="destructive">Save {discount}%</Badge>
          </>
        )}
      </div>

      <Separator />

      {/* Description */}
      <div>
        <h3 className="font-semibold mb-2">Description</h3>
        <p className="text-muted-foreground leading-relaxed">{product.description}</p>
      </div>

      {/* Color Selection */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">Color</h3>
          <span className="text-sm text-muted-foreground">{selectedColor.name}</span>
        </div>
        <div className="flex gap-3">
          {product.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color)}
              className={cn(
                'relative h-12 w-12 rounded-full border-2 transition-all',
                selectedColor.name === color.name
                  ? 'border-primary ring-2 ring-primary ring-offset-2'
                  : 'border-gray-300 hover:border-gray-400'
              )}
              style={{ backgroundColor: color.hex }}
            >
              {selectedColor.name === color.name && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-white shadow-lg" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">Size</h3>
          <button className="text-sm text-primary hover:underline">Size Guide</button>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={cn(
                'border rounded-lg py-3 font-medium transition-all',
                selectedSize === size
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-gray-300 hover:border-gray-400'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Add to Cart Buttons */}
      <div className="space-y-3">
        <Button
          size="lg"
          className="w-full"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
        <Button size="lg" variant="outline" className="w-full">
          <Heart className="mr-2 h-5 w-5" />
          Add to Wishlist
        </Button>
      </div>

      <Separator />

      {/* Features */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <Truck className="h-5 w-5 text-muted-foreground" />
          <span>Free shipping on orders over $100</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <RotateCcw className="h-5 w-5 text-muted-foreground" />
          <span>30-day easy returns</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Shield className="h-5 w-5 text-muted-foreground" />
          <span>1-year warranty included</span>
        </div>
      </div>
    </div>
  );
}