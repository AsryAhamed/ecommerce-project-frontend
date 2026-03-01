import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import { Button } from '../components/common/Button';
import { Loading } from '../components/common/Loading';
import { ErrorMessage } from '../components/common/ErrorMessage';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(slug!);
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  if (loading) {
    return <Loading fullScreen />;
  }

  if (error || !product) {
    return (
      <div className="container-custom py-12">
        <ErrorMessage message="Product not found" />
      </div>
    );
  }

  const images = product.images && product.images.length > 0
    ? product.images
    : product.image_url
    ? [product.image_url]
    : ['/placeholder-product.jpg'];

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="container-custom py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-gray-600">
        <button onClick={() => navigate('/')} className="hover:text-black">
          Home
        </button>
        <span className="mx-2">/</span>
        <button onClick={() => navigate('/products')} className="hover:text-black">
          Products
        </button>
        <span className="mx-2">/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="mb-4">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full aspect-square object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border-2 ${
                    selectedImage === index ? 'border-black' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full aspect-square object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          
          {product.category && (
            <p className="text-gray-600 mb-4">{product.category.name}</p>
          )}

          <p className="text-3xl font-bold mb-6">{formatPrice(product.price)}</p>

          {product.description && (
            <div className="mb-8">
              <h2 className="font-semibold mb-2">Description</h2>
              <p className="text-gray-600 whitespace-pre-line">{product.description}</p>
            </div>
          )}

          {/* Stock Status */}
          <div className="mb-6">
            {product.stock > 0 ? (
              <p className="text-green-600 font-medium">
                In Stock ({product.stock} available)
              </p>
            ) : (
              <p className="text-red-600 font-medium">Out of Stock</p>
            )}
          </div>

          {/* Quantity Selector */}
          {product.stock > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                >
                  -
                </button>
                <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Add to Cart Buttons */}
          <div className="space-y-4">
            <Button
              fullWidth
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
            </Button>
            <Button
              fullWidth
              variant="outline"
              onClick={handleBuyNow}
              disabled={product.stock === 0}
            >
              Buy Now
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 border-t border-gray-200 pt-8 space-y-4 text-sm text-gray-600">
            <p>• Free shipping on all orders</p>
            <p>• Easy returns within 7 days</p>
            <p>• 100% authentic products</p>
          </div>
        </div>
      </div>
    </div>
  );
};