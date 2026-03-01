import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../hooks/useOrders';
import { Input } from '../components/common/Input';
import { Textarea } from '../components/common/Textarea';
import { Button } from '../components/common/Button';
import { formatPrice, getWhatsAppLink } from '../utils/helpers';
import type { CheckoutFormData } from '../types';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  const { createOrder, loading, error } = useOrders();

  const [formData, setFormData] = useState<CheckoutFormData>({
    customer_name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postal_code: '',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState<Partial<CheckoutFormData>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (formErrors[name as keyof CheckoutFormData]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<CheckoutFormData> = {};

    if (!formData.customer_name.trim()) {
      errors.customer_name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      errors.phone = 'Invalid phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email address';
    }

    if (!formData.address.trim()) {
      errors.address = 'Address is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const order = await createOrder(formData);

    if (order) {
      // Generate WhatsApp link
      const whatsappLink = getWhatsAppLink('+94777555059', {
        orderId: order.id,
        customerName: formData.customer_name,
        total: cart.total,
        items: cart.items.map((item) => ({
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
        })),
      });

      // Redirect to WhatsApp
      window.location.href = whatsappLink;
    }
  };

  if (cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container-custom py-12">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>

            <div className="space-y-6">
              <Input
                label="Full Name *"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                error={formErrors.customer_name}
                placeholder="John Doe"
              />

              <Input
                label="Phone Number *"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                error={formErrors.phone}
                placeholder="+94 77 123 4567"
              />

              <Input
                label="Email (Optional)"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={formErrors.email}
                placeholder="john@example.com"
              />

              <h2 className="text-2xl font-semibold mt-8 mb-6">Delivery Address</h2>

              <Textarea
                label="Street Address *"
                name="address"
                value={formData.address}
                onChange={handleChange}
                error={formErrors.address}
                placeholder="123 Main Street, Apartment 4B"
                rows={3}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Colombo"
                />

                <Input
                  label="Postal Code"
                  name="postal_code"
                  value={formData.postal_code}
                  onChange={handleChange}
                  placeholder="00100"
                />
              </div>

              <Textarea
                label="Order Notes (Optional)"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any special instructions for delivery"
                rows={3}
              />
            </div>

            {error && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div className="mt-8">
              <Button type="submit" fullWidth loading={loading}>
                Place Order via WhatsApp
              </Button>
              <p className="text-sm text-gray-500 text-center mt-4">
                You'll be redirected to WhatsApp to confirm your order
              </p>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 border border-gray-200 p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              {cart.items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <img
                    src={item.product.image_url || '/placeholder-product.jpg'}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover"
                  />
                  <div className="flex-grow">
                    <p className="font-medium text-sm">{item.product.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-sm">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-300 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatPrice(cart.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">Free</span>
              </div>
              <div className="border-t border-gray-300 pt-2 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-semibold text-lg">{formatPrice(cart.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};