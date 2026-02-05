'use client';

import { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  helpful: number;
  verified: boolean;
}

const mockReviews: Review[] = [
  {
    id: '1',
    author: 'Michael Chen',
    rating: 5,
    date: '2 weeks ago',
    title: 'Perfect fit and amazing comfort!',
    content: 'These sneakers exceeded my expectations. The cushioning is incredible and they look even better in person. Highly recommend for daily wear.',
    helpful: 24,
    verified: true,
  },
  {
    id: '2',
    author: 'Sarah Johnson',
    rating: 4,
    date: '1 month ago',
    title: 'Great quality but runs slightly large',
    content: 'Love the design and build quality. However, I would recommend going half a size down. Overall very satisfied with my purchase.',
    helpful: 18,
    verified: true,
  },
  {
    id: '3',
    author: 'David Kim',
    rating: 5,
    date: '1 month ago',
    title: 'Best sneakers I\'ve owned',
    content: 'Absolutely love these! Super comfortable for running and they have great ankle support. The colorway is stunning.',
    helpful: 31,
    verified: false,
  },
];

interface ProductReviewsProps {
  rating: number;
  reviewCount: number;
}

export function ProductReviews({ rating, reviewCount }: ProductReviewsProps) {
  const [reviews] = useState<Review[]>(mockReviews);

  const ratingDistribution = [
    { stars: 5, count: 245, percentage: 72 },
    { stars: 4, count: 68, percentage: 20 },
    { stars: 3, count: 20, percentage: 6 },
    { stars: 2, count: 5, percentage: 1 },
    { stars: 1, count: 4, percentage: 1 },
  ];

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">Customer Reviews</h3>
          <div className="flex items-center gap-4">
            <div className="text-5xl font-bold">{rating}</div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-5 w-5',
                      i < Math.floor(rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    )}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Based on {reviewCount} reviews
              </p>
            </div>
          </div>
          <Button className="w-full md:w-auto">Write a Review</Button>
        </div>

        <div className="space-y-3">
          {ratingDistribution.map(({ stars, count, percentage }) => (
            <div key={stars} className="flex items-center gap-4">
              <span className="text-sm font-medium w-12">{stars} star</span>
              <Progress value={percentage} className="flex-1" />
              <span className="text-sm text-muted-foreground w-12 text-right">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Individual Reviews */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="space-y-4">
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarFallback>{review.author[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{review.author}</span>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                      Verified Purchase
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'h-4 w-4',
                          i < review.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{review.title}</h4>
                  <p className="text-muted-foreground">{review.content}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    Helpful ({review.helpful})
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <ThumbsDown className="h-4 w-4" />
                    Not Helpful
                  </button>
                </div>
              </div>
            </div>
            <Separator />
          </div>
        ))}
      </div>

      <Button variant="outline" className="w-full">
        Load More Reviews
      </Button>
    </div>
  );
}