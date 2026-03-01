import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { ProductGrid } from '../products/ProductGrid';
import { Button } from '../common/Button';

interface FeaturedProductsProps {
  products: Product[];
  loading?: boolean;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  loading,
}) => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-gray-500 mb-2">
            Our Shop
          </p>
          <h2 className="text-responsive-xl font-bold mb-4">New Arrivals</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our latest collection of premium clothing designed for comfort
            and style.
          </p>
        </div>

        <ProductGrid products={products} loading={loading} />

        {products.length > 0 && (
          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};