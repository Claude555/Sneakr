'use client';

import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { categories, brands } from '@/data/products';
import { X } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategories: string[];
  selectedBrands: string[];
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onClearFilters: () => void;
}

export function FilterSidebar({
  selectedCategories,
  selectedBrands,
  onCategoryChange,
  onBrandChange,
  onClearFilters,
}: FilterSidebarProps) {
  const hasActiveFilters = selectedCategories.length > 0 || selectedBrands.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <Separator />

      {/* Categories */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Category</h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => onCategoryChange(category)}
              />
              <Label
                htmlFor={`category-${category}`}
                className="text-sm font-normal cursor-pointer"
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Brands */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Brand</h4>
        <div className="space-y-3">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => onBrandChange(brand)}
              />
              <Label
                htmlFor={`brand-${brand}`}
                className="text-sm font-normal cursor-pointer"
              >
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range - Static for now */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Price Range</h4>
        <div className="space-y-3">
          {['Under $100', '$100 - $200', '$200 - $300', 'Over $300'].map((range) => (
            <div key={range} className="flex items-center space-x-2">
              <Checkbox id={`price-${range}`} />
              <Label htmlFor={`price-${range}`} className="text-sm font-normal cursor-pointer">
                {range}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}