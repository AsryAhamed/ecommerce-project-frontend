import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="container-custom py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">About Us</h1>

        <div className="prose prose-lg max-w-none">
          <div className="mb-12">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
              alt="Our Store"
              className="w-full h-96 object-cover mb-8"
            />
          </div>

          <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-6">
            Skye Clothing was founded with a simple mission: to create high-quality,
            comfortable clothing that flatters every angle. We believe that what you wear
            should make you feel confident and comfortable throughout your day.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Our Philosophy</h2>
          <p className="text-gray-600 mb-6">
            Feel more comfortable and confident every time you slip your arms through the
            sleeves. These small moments add up to a better day. Skye Clothing believes
            this is where clothing's inherent value lies.
          </p>
          <p className="text-gray-600 mb-6">
            Our attention to materials, design, finishes, and comfort-enhancing details
            are among the ways we make simple clothing you'll want to wear every day.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Quality & Craftsmanship</h2>
          <p className="text-gray-600 mb-6">
            We've taken a close look at what's essential for a life well lived. Every
            piece in our collection is carefully crafted using premium materials and
            attention to detail that ensures durability and comfort.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Our Commitment</h2>
          <p className="text-gray-600 mb-6">
            We're committed to providing you with:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
            <li>Premium quality fabrics that last</li>
            <li>Thoughtful designs for everyday wear</li>
            <li>Excellent customer service</li>
            <li>Fast and reliable shipping</li>
            <li>Easy returns and exchanges</li>
          </ul>

          <div className="bg-gray-50 border border-gray-200 p-8 mt-12 text-center">
            <h3 className="text-2xl font-semibold mb-4">
              Welcome to a new season with LifeWear
            </h3>
            <p className="text-gray-600">
              Join thousands of satisfied customers who trust Skye Clothing for their
              everyday wardrobe essentials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};