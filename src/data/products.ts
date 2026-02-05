import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Air Revolution Pro',
    brand: 'NikeX',
    price: 189.99,
    originalPrice: 249.99,
    description: 'Revolutionary comfort meets cutting-edge design. Features adaptive cushioning technology and premium leather construction.',
    category: 'Running',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'Black/White', hex: '#000000', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800' },
      { name: 'Red/Black', hex: '#DC143C', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800' },
    ],
    rating: 4.8,
    reviewCount: 342,
    inStock: true,
    featured: true,
    badge: 'Sale',
  },
  // Add 10-15 more products here for a complete demo
  {
    id: '2',
    name: 'Urban Street Classic',
    brand: 'Adidos',
    price: 129.99,
    description: 'Timeless streetwear design with modern comfort. Perfect for everyday wear.',
    category: 'Lifestyle',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
    ],
    sizes: ['7', '8', '9', '10', '11'],
    colors: [
      { name: 'White/Green', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800' },
    ],
    rating: 4.5,
    reviewCount: 189,
    inStock: true,
    badge: 'New',
  },
  {
    id: '3',
    name: 'NikeX Court Legend 2024',
    brand: 'NikeX',
    price: 229.99,
    description: 'Timeless streetwear design with modern comfort. Perfect for everyday wear.',
    category: 'Basketball',
    images: [
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800',
    ],
    sizes: ['7', '8', '9', '10', '11'],
    colors: [
      { name: 'White/Green', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800' },
    ],
    rating: 4.5,
    reviewCount: 189,
    inStock: true,
    badge: 'New',
  },
  {
    id: '4',
    name: 'Air Max 270 React',
    brand: 'NikeX',
    price: 179.99,
    description: 'Timeless streetwear design with modern comfort. Perfect for everyday wear.',
    category: 'Basketball',
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800',
    ],
    sizes: ['7', '8', '9', '10', '11'],
    colors: [
      { name: 'White/Green', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800' },
    ],
    rating: 4.5,
    reviewCount: 189,
    inStock: true,
    badge: 'New',
  },
  {
    id: '5',
    name: 'Jordan Retro 1 High OG',
    brand: 'Jordan',
    price: 189.99,
    description: 'Timeless streetwear design with modern comfort. Perfect for everyday wear.',
    category: 'Lifestyle',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800',
    ],
    sizes: ['7', '8', '9', '10', '11'],
    colors: [
      { name: 'White/Green', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800' },
    ],
    rating: 4.5,
    reviewCount: 189,
    inStock: true,
    badge: 'New',
  },
  // Continue adding more products...
];

export const categories = ['All', 'Running', 'Basketball', 'Lifestyle', 'Training'];
export const brands = ['NikeX', 'Adidos', 'Puma', 'NewBalance', 'Converse'];