import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=800"
              alt="About Skye Clothing"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-responsive-lg font-bold mb-6">
              Simplicity, made even better!
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Feel more comfortable and confident every time you slip your arms
                through the sleeves. These small moments add up to a better day. Skye
                Clothing believes this is where clothing's inherent value lies.
              </p>
              <p>
                Our attention to materials, design, finishes, and comfort-enhancing
                details are among the ways we make simple clothing you'll want to wear
                every day.
              </p>
              <p>
                We've taken a close look at what's essential for a life well lived.
                Welcome to a new season with LifeWear.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};