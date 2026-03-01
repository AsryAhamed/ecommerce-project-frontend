import React from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { AboutSection } from '../components/home/AboutSection';
import { useCategories } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';

export const Home: React.FC = () => {
  const { categories } = useCategories();
  const { products, loading } = useProducts({ featured: true, limit: 8 });

  return (
    <div>
      <HeroSlider />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={products} loading={loading} />
      <AboutSection />
    </div>
  );
};