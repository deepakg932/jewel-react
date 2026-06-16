// src/components/modals/ProductDetailModal.jsx
import React from 'react';
import { X, Star, Shield, Truck, RotateCcw, Gift, Heart, Share2 } from 'lucide-react';
import ProductTabs from './ProductTabs';

const ProductDetailModal = ({ product, onClose, onEnquire }) => {
  const [selectedQuantity, setSelectedQuantity] = React.useState(1);
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  if (!product) return null;

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalfStar && (
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" fillOpacity={0.5} />
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h3 className="font-serif text-2xl font-bold text-primary">Quick View</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error("Image failed to load:", e);
                  }}
                />
              </div>
              {product.discount > 0 && (
                <div className="absolute top-4 right-4">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{product.discount}%
                  </span>
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-3xl font-bold text-primary mb-1">
                  {product.name || "Product Name"}
                </h2>
                <p className="text-accent font-semibold tracking-wider text-sm">
                  {product.subtitle || product.metal_type || "Jewelry"}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                {renderStars(product.rating || 4.5)}
                <span className="text-sm text-muted-foreground">
                  {product.reviewCount || 0} customer reviews
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-primary">
                  ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      ${typeof product.originalPrice === 'number' ? product.originalPrice.toFixed(2) : product.originalPrice}
                    </span>
                    <span className="text-green-600 text-sm font-semibold">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              {/* Additional Product Details from API */}
              {(product.metal_type || product.purity || product.net_weight || product.sku) && (
                <div className="bg-gray-50 p-3 rounded-lg space-y-1">
                  <h4 className="font-semibold text-primary text-sm">Product Specifications</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {product.metal_type && (
                      <div>
                        <span className="text-muted-foreground">Metal Type:</span>
                        <span className="ml-1 font-medium">{product.metal_type}</span>
                      </div>
                    )}
                    {product.purity && (
                      <div>
                        <span className="text-muted-foreground">Purity:</span>
                        <span className="ml-1 font-medium">{product.purity}</span>
                      </div>
                    )}
                    {product.net_weight && (
                      <div>
                        <span className="text-muted-foreground">Weight:</span>
                        <span className="ml-1 font-medium">{product.net_weight} g</span>
                      </div>
                    )}
                    {product.sku && (
                      <div>
                        <span className="text-muted-foreground">SKU:</span>
                        <span className="ml-1 font-medium">{product.sku}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Short Description */}
              {product.description && (
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {product.description}
                </p>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="font-semibold text-primary">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button 
                    onClick={() => setSelectedQuantity(Math.max(1, selectedQuantity - 1))}
                    className="px-3 py-1 hover:bg-gray-100 transition"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 border-x border-gray-300 min-w-[50px] text-center">
                    {selectedQuantity}
                  </span>
                  <button 
                    onClick={() => setSelectedQuantity(selectedQuantity + 1)}
                    className="px-3 py-1 hover:bg-gray-100 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-primary" />
                  <span>Authenticity Guaranteed</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="w-4 h-4 text-primary" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <RotateCcw className="w-4 h-4 text-primary" />
                  <span>30-Day Returns</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Gift className="w-4 h-4 text-primary" />
                  <span>Gift Box Included</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => {
                    onClose();
                    onEnquire(product);
                  }}
                  className="flex-1 bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary/90 transition-all duration-300"
                >
                  Enquire Now
                </button>
                <button 
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="p-3 border border-gray-300 rounded-full hover:border-primary hover:text-primary transition group"
                >
                  <Heart className={`w-5 h-5 transition ${isWishlisted ? 'fill-red-500 text-red-500' : 'group-hover:text-primary'}`} />
                </button>
                <button className="p-3 border border-gray-300 rounded-full hover:border-primary hover:text-primary transition group">
                  <Share2 className="w-5 h-5 group-hover:text-primary" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <ProductTabs product={product} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;