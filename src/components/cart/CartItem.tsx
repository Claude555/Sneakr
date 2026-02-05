'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { CartItem as CartItemType } from '@/types';
import Image from 'next/image';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex gap-4">
      <div className="relative h-24 w-24 overflow-hidden rounded-lg border">
        <Image
          src={item.images[0]}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex justify-between">
          <div>
            <h4 className="font-semibold text-sm">{item.name}</h4>
            <p className="text-xs text-muted-foreground">{item.brand}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
          <span>Size: {item.selectedSize}</span>
          <span>•</span>
          <span>{item.selectedColor}</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.selectedSize,
                  item.selectedColor,
                  item.quantity - 1
                )
              }
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.selectedSize,
                  item.selectedColor,
                  item.quantity + 1
                )
              }
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <span className="font-semibold">{formatCurrency(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  );
}