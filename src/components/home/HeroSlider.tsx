import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: 'Tees to flatter every angle',
    subtitle: 'Discover our new collection',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1600',
    cta: 'Shop Now',
    link: '/products',
  },
  {
    id: 2,
    title: "Check out what we've got for you",
    subtitle: 'Premium quality, everyday comfort',
    image: 'https://images.unsplash.com/photo-1620799140188-3b2a7c2e0e12?w=1600',
    cta: 'Shop Now',
    link: '/products',
  },
  {
    id: 3,
    title: 'Head-turning summer styles',
    subtitle: 'Fresh arrivals for the season',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1600',
    cta: 'Shop Now',
    link: '/products',
  },
];

export const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    startAutoSlide();
    return stopAutoSlide;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startAutoSlide = () => {
    stopAutoSlide();
    intervalRef.current = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    startAutoSlide(); // reset timer on manual click
  };

  return (
    <div className="relative w-full h-[85vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background */}
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* Overlay */}
            <div className="w-full h-full bg-black bg-opacity-40 flex items-center">
              <div className="container mx-auto px-6">
                <div className="text-white max-w-3xl">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8">
                    {slide.subtitle}
                  </p>
                  <Link
                    to={slide.link}
                    className="inline-block bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/50 w-3'
            }`}
          />
        ))}
      </div>
    </div>
  );
};