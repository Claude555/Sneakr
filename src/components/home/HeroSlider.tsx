'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  brand: string;
  productId: string;
  color: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: 'Air Revolution Pro',
    subtitle: 'NikeX Innovation',
    description: 'Experience the future of running with adaptive cushioning technology',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200',
    brand: 'NikeX',
    productId: '1',
    color: 'from-blue-600 via-purple-600 to-pink-600',
  },
  {
    id: 2,
    title: 'Urban Street Classic',
    subtitle: 'Adidos Originals',
    description: 'Timeless design meets modern comfort for everyday style',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200',
    brand: 'Adidos',
    productId: '2',
    color: 'from-green-600 via-teal-600 to-cyan-600',
  },
  {
    id: 3,
    title: 'Court Legend 2024',
    subtitle: 'NikeX Basketball',
    description: 'Dominate the court with superior ankle support and explosive energy',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1200',
    brand: 'NikeX',
    productId: '3',
    color: 'from-orange-600 via-red-600 to-pink-600',
  },
  {
    id: 4,
    title: 'Velocity Runner',
    subtitle: 'NewBalance Performance',
    description: 'Engineered for speed with FuelCell technology',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=1200',
    brand: 'NewBalance',
    productId: '4',
    color: 'from-yellow-600 via-orange-600 to-red-600',
  },
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative h-[70vh] lg:h-[80vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 bg-gradient-to-br ${slide.color}`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>

          {/* Content */}
          <div className="relative container mx-auto px-4 h-full">
            <div className="grid lg:grid-cols-2 gap-8 h-full items-center">
              {/* Text Content */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-white space-y-6 z-10"
              >
                <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur rounded-full text-sm font-semibold">
                  {slide.brand}
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
                  {slide.title}
                </h1>
                <p className="text-xl lg:text-2xl text-white/90">
                  {slide.description}
                </p>
                <div className="flex gap-4 pt-4">
                  <Link href={`/product/${slide.productId}`}>
                    <Button size="lg" className="bg-white text-black hover:bg-white/90">
                      Shop Now
                    </Button>
                  </Link>
                  <Link href="#all-products">
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="border-white text-black hover:bg-black/10"
                    >
                      Explore Collection
                    </Button>
                  </Link>
                </div>
              </motion.div>

              {/* Product Image */}
              <motion.div
                initial={{ x: 50, opacity: 0, scale: 0.8 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="hidden lg:flex items-center justify-center"
              >
                <div className="relative w-full h-[500px]">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full opacity-80 hover:opacity-100 z-10"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full opacity-80 hover:opacity-100 z-10"
            onClick={nextSlide}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'w-8 bg-white' 
                    : 'w-2 bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}