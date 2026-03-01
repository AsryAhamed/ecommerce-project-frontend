import React from 'react';
import { Link } from 'react-router-dom';
import type { CartItem as CartItemType } from '../../types';
import { formatPrice } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      {/* Product Image */}
      <Link to={`/products/${item.product.slug}`} className="flex-shrink-0">
        <img
          src={item.product.image_url || '/placeholder-product.jpg'}
          alt={item.product.name}
          className="w-24 h-24 object-cover"
        />
      </Link>

      {/* Product Details */}
      <div className="flex-grow">
        <Link
          to={`/products/${item.product.slug}`}
          className="font-medium text-gray-900 hover:text-gray-600"
        >
          {item.product.name}
        </Link>
        <p className="text-gray-600 text-sm mt-1">
          {formatPrice(item.product.price)}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            className="w-8 h-8 border border-gray-300 flex items-center justify-center hover:bg-gray-100"
          >
            -
          </button>
          <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            className="w-8 h-8 border border-gray-300 flex items-center justify-center hover:bg-gray-100"
            disabled={item.quantity >= item.product.stock}
          >
            +
          </button>
        </div>

        {/* Stock Warning */}
        {item.quantity >= item.product.stock && (
          <p className="text-xs text-red-600 mt-2">
            Maximum stock reached ({item.product.stock} available)
          </p>
        )}
      </div>

      {/* Item Total & Remove */}
      <div className="text-right flex flex-col justify-between">
        <p className="font-semibold text-gray-900">
          {formatPrice(item.product.price * item.quantity)}
        </p>
        <button
          onClick={() => removeFromCart(item.product.id)}
          className="text-sm text-red-600 hover:text-red-800 mt-2"
        >
          Remove
        </button>
      </div>
    </div>
  );
};