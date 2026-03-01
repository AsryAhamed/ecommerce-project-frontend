import React from 'react';
import { Link } from 'react-router-dom';
import type { Category } from '../../types';

interface CategoryGridProps {
  categories: Category[];
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories }) => {
  // Display first 3 categories
  const displayCategories = categories.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="container-custom">
        <h2 className="text-center text-responsive-xl font-bold mb-12">
          Shop by Category
        </h2>
        <div className="category-grid">
          {displayCategories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="category-card group"
            >
              <img
                src={category.image_url || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'}
                alt={category.name}
                className="category-card-image group-hover:scale-110"
              />
              <div className="category-card-overlay group-hover:bg-opacity-40">
                <div className="text-white text-center">
                  <h3 className="text-2xl font-semibold mb-4">{category.name}</h3>
                  <span className="btn btn-secondary">Shop Now</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};