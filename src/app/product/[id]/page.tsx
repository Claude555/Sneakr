import { products } from '@/data/products';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductInfo } from '@/components/product/ProductInfo';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductReviews } from '@/components/product/ProductReviews';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { notFound } from 'next/navigation';

// This is required for static generation
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

// Mark params as async (Next.js 15 requirement)
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Product Details */}
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductGallery images={product.images} productName={product.name} />
          <ProductInfo product={product} />
        </div>

        {/* Additional Info Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="reviews" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger 
                value="reviews" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                Reviews ({product.reviewCount})
              </TabsTrigger>
              <TabsTrigger 
                value="details"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                Product Details
              </TabsTrigger>
              <TabsTrigger 
                value="shipping"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                Shipping & Returns
              </TabsTrigger>
            </TabsList>
            <TabsContent value="reviews" className="mt-8">
              <ProductReviews rating={product.rating} reviewCount={product.reviewCount} />
            </TabsContent>
            <TabsContent value="details" className="mt-8">
              <div className="space-y-6 max-w-3xl">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Features</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Premium materials for long-lasting durability</li>
                    <li>• Advanced cushioning technology for superior comfort</li>
                    <li>• Breathable mesh upper for optimal ventilation</li>
                    <li>• Rubber outsole with enhanced traction pattern</li>
                    <li>• Reinforced toe cap for added protection</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-4">Specifications</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Category:</span>
                      <span className="ml-2 font-medium">{product.category}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Brand:</span>
                      <span className="ml-2 font-medium">{product.brand}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Available Sizes:</span>
                      <span className="ml-2 font-medium">{product.sizes.join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Colors:</span>
                      <span className="ml-2 font-medium">{product.colors.length} options</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="shipping" className="mt-8">
              <div className="space-y-6 max-w-3xl">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Shipping Information</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Free standard shipping on orders over $100</li>
                    <li>• Standard delivery: 3-5 business days</li>
                    <li>• Express delivery: 1-2 business days (additional fee)</li>
                    <li>• International shipping available to select countries</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-4">Returns & Exchanges</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 30-day return policy for unworn items</li>
                    <li>• Free returns with prepaid shipping label</li>
                    <li>• Easy exchange process for different sizes or colors</li>
                    <li>• Full refund processed within 5-7 business days</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="bg-gray-50 py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}