import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/helpers';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/products/${product.slug}`} className="product-card group">
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={product.image_url || '/placeholder-product.jpg'}
          alt={product.name}
          className="product-card-image group-hover:scale-105"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-white text-black px-4 py-2 text-sm font-medium">
              Out of Stock
            </span>
          </div>
        )}
      </div>
      <div className="mt-4">
        <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
        <p className="text-gray-900 font-semibold">{formatPrice(product.price)}</p>
        {product.category && (
          <p className="text-sm text-gray-500 mt-1">{product.category.name}</p>
        )}
      </div>
    </Link>
  );
};