'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Mail } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('Successfully subscribed!', {
        description: 'Check your email for exclusive offers.',
      });
      setEmail('');
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur">
            <Mail className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Join Our Newsletter
          </h2>
          <p className="text-lg text-white/90">
            Subscribe to get exclusive offers, new product launches, and style tips delivered to your inbox.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/90 backdrop-blur border-0 h-12"
            />
            <Button 
              type="submit" 
              size="lg" 
              className="bg-white text-purple-600 hover:bg-white/90 whitespace-nowrap"
              disabled={loading}
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </form>
          <p className="text-sm text-white/70">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </section>
  );
}