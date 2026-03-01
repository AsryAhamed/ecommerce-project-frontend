import React from 'react';

export const Policies: React.FC = () => {
  return (
    <div className="container-custom py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          Policies
        </h1>

        <div className="space-y-12">
          {/* Shipping & Delivery */}
          <section>
            <h2 className="text-3xl font-semibold mb-6">Shipping & Delivery</h2>
            <div className="space-y-4 text-gray-600">
              <div>
                <h3 className="font-semibold text-black mb-2">Processing Time</h3>
                <p>
                  Orders are processed within 1-2 business days (Monday to Saturday).
                  Orders placed on Sunday or public holidays will be processed on the
                  next business day.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Delivery Time</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Colombo & Suburbs: 2-3 business days</li>
                  <li>Island-wide: 3-5 business days</li>
                  <li>Remote areas: 5-7 business days</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Shipping Costs</h3>
                <p>
                  We offer FREE SHIPPING on all orders across Sri Lanka. No minimum
                  order value required.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Order Tracking</h3>
                <p>
                  Once your order is shipped, you will receive a WhatsApp message with
                  tracking information. You can contact us anytime for order status
                  updates.
                </p>
              </div>
            </div>
          </section>

          {/* Return & Exchange */}
          <section className="border-t border-gray-200 pt-12">
            <h2 className="text-3xl font-semibold mb-6">Return & Exchange Policy</h2>
            <div className="space-y-4 text-gray-600">
              <div>
                <h3 className="font-semibold text-black mb-2">Return Period</h3>
                <p>
                  You may return items within 7 days from the date of delivery for a
                  full refund or exchange.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Return Conditions</h3>
                <p>To be eligible for a return, items must:</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Be unused and unwashed</li>
                  <li>Have all original tags attached</li>
                  <li>Be in original packaging</li>
                  <li>Be free from any damage or alterations</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">How to Return</h3>
                <ol className="list-decimal list-inside space-y-1 ml-4">
                  <li>Contact us via WhatsApp or email</li>
                  <li>Provide your order number and reason for return</li>
                  <li>Pack the items securely in original packaging</li>
                  <li>We'll arrange a pickup or provide return instructions</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Refund Process</h3>
                <p>
                  Refunds will be processed within 5-7 business days after we receive
                  and inspect the returned items. The refund will be issued to your
                  original payment method.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Exchanges</h3>
                <p>
                  We're happy to exchange items for a different size or color. Contact
                  us to initiate an exchange. Exchanges are subject to stock
                  availability.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Non-Returnable Items</h3>
                <p>The following items cannot be returned:</p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Items on sale or clearance (unless defective)</li>
                  <li>Gift cards</li>
                  <li>Customized or personalized items</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Privacy Policy */}
          <section className="border-t border-gray-200 pt-12">
            <h2 className="text-3xl font-semibold mb-6">Privacy Policy</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                At Skye Clothing, we respect your privacy and are committed to
                protecting your personal information. This Privacy Policy explains how
                we collect, use, and safeguard your data.
              </p>

              <div>
                <h3 className="font-semibold text-black mb-2">Information We Collect</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Name and contact information</li>
                  <li>Shipping address</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Order history and preferences</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">How We Use Your Information</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Process and fulfill your orders</li>
                  <li>Communicate about your orders</li>
                  <li>Send promotional emails (with your consent)</li>
                  <li>Improve our products and services</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">Data Security</h3>
                <p>
                  We implement industry-standard security measures to protect your
                  personal information. Your data is encrypted and stored securely.
                </p>
              </div>
            </div>
          </section>

          {/* Contact for Policies */}
          <section className="bg-gray-50 border border-gray-200 p-8">
            <h3 className="text-xl font-semibold mb-4">Questions About Our Policies?</h3>
            <p className="text-gray-600 mb-4">
              If you have any questions about our shipping, return, or privacy policies,
              please don't hesitate to contact us.
            </p>
            <div className="space-y-2">
              <p className="text-gray-600">
                <span className="font-medium text-black">Email:</span>{' '}
                info@skyeclothing.lk
              </p>
              <p className="text-gray-600">
                <span className="font-medium text-black">Phone:</span> +94 777 555 059
              </p>
              <p className="text-gray-600">
                <span className="font-medium text-black">WhatsApp:</span>{' '}
                <a
                  href="https://wa.me/94777555059"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black underline"
                >
                  Chat with us
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};