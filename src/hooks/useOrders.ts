import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import type { Order, CheckoutFormData } from '../types';
import { useCart } from '../context/CartContext';

export const useOrders = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { cart, clearCart } = useCart();

  const createOrder = async (formData: CheckoutFormData): Promise<Order | null> => {
    try {
      setLoading(true);
      setError(null);

      // Prepare order items
      const items = cart.items.map((item) => ({
        product_id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image_url: item.product.image_url,
      }));

      // Create order
      const { data, error: insertError } = await supabase
        .from('orders')
        .insert([
          {
            customer_name: formData.customer_name,
            phone: formData.phone,
            email: formData.email,
            address: formData.address,
            city: formData.city,
            postal_code: formData.postal_code,
            items,
            total: cart.total,
            notes: formData.notes,
            status: 'pending',
          },
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      // Clear cart after successful order
      clearCart();

      return data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message);
      console.error('Error creating order:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { createOrder, loading, error };
};