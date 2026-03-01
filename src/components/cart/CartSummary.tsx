import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';
import { Button } from '../common/Button';

export const CartSummary: React.FC = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  const shipping = 0; // Free shipping for now
  const subtotal = cart.total;
  const total = subtotal + shipping;

  return (
    <div className="bg-gray-50 border border-gray-200 p-6 sticky top-24">
      <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="font-medium">
            {shipping === 0 ? 'Free' : formatPrice(shipping)}
          </span>
        </div>
        <div className="border-t border-gray-300 pt-3 flex justify-between">
          <span className="font-semibold">Total</span>
          <span className="font-semibold text-lg">{formatPrice(total)}</span>
        </div>
      </div>

      <Button
        fullWidth
        onClick={() => navigate('/checkout')}
        disabled={cart.items.length === 0}
      >
        Proceed to Checkout
      </Button>

      <p className="text-xs text-gray-500 text-center mt-4">
        Secure checkout · Free shipping on all orders
      </p>
    </div>
  );
};