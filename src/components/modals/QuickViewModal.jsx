// src/components/modals/QuickViewModal.jsx
import React, { useState } from 'react';
import { X, Star, Shield, Truck, RotateCcw, Gift, Heart, Share2, Minus, Plus, TrendingUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const QuickViewModal = ({ product, onClose, onEnquire }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedMetal, setSelectedMetal] = useState('yellow-gold');
  const [selectedSize, setSelectedSize] = useState('7');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const location = useLocation();
  
  // Check if we're on trending page
  const fromTrending = location.pathname === '/trending';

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

  const metalOptions = [
    { id: 'yellow-gold', name: 'Yellow Gold', color: 'bg-yellow-500' },
    { id: 'white-gold', name: 'White Gold', color: 'bg-gray-300' },
    { id: 'rose-gold', name: 'Rose Gold', color: 'bg-rose-400' },
  ];

  const sizeOptions = ['5', '6', '7', '8', '9'];

  // Helper function to get image URL
  const getImageUrl = () => {
    if (!product) return "https://via.placeholder.com/600x600?text=No+Image";
    
    // Check if product has image or imageUrl
    const imagePath = product.image || product.imageUrl;
    if (!imagePath) return "https://via.placeholder.com/600x600?text=No+Image";
    
    // If it's already a full URL, return it
    if (imagePath.startsWith('http')) return imagePath;
    
    // Otherwise, prepend the storage URL
    return `https://jewelerybillingsoftware.com/storage/${imagePath}`;
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h3 className="font-serif text-xl font-bold text-primary">Quick View</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img 
                  src={getImageUrl()} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error("Image failed to load:", getImageUrl());
                    e.target.src = "https://via.placeholder.com/600x600?text=No+Image";
                  }}
                />
              </div>
              {/* Trending Badge */}
              {product.isTrending && (
                <div className="absolute top-4 left-4">
                  <span className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    <TrendingUp className="w-4 h-4" />
                    Trending {product.rank ? `#${product.rank}` : ''}
                  </span>
                </div>
              )}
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
                <h2 className="font-serif text-2xl font-bold text-primary mb-1">{product.name}</h2>
                <p className="text-accent font-semibold tracking-wider text-sm">{product.subtitle || product.metal_type || "JEWELRY"}</p>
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
                <span className="text-2xl font-bold text-primary">
                  ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-sm text-muted-foreground line-through">
                      ${typeof product.originalPrice === 'number' ? product.originalPrice.toFixed(2) : product.originalPrice}
                    </span>
                    <span className="text-green-600 text-sm font-semibold">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              {/* Trending Stats */}
              {product.isTrending && (
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-orange-700 text-sm flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    Trending Product
                  </h4>
                  <div className="grid grid-cols-2 gap-2 mt-1 text-xs">
                    {product.total_quantity_sold > 0 && (
                      <div>
                        <span className="text-muted-foreground">Sold:</span>
                        <span className="ml-1 font-semibold text-orange-600">{product.total_quantity_sold}</span>
                      </div>
                    )}
                    {product.total_orders > 0 && (
                      <div>
                        <span className="text-muted-foreground">Orders:</span>
                        <span className="ml-1 font-semibold text-orange-600">{product.total_orders}</span>
                      </div>
                    )}
                    {product.rank && (
                      <div>
                        <span className="text-muted-foreground">Rank:</span>
                        <span className="ml-1 font-semibold text-orange-600">#{product.rank}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Additional Product Info from API */}
              {(product.metal_type || product.purity || product.net_weight) && (
                <div className="bg-gray-50 p-3 rounded-lg space-y-1">
                  <h4 className="font-semibold text-primary text-sm">Product Details</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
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
                        <span className="ml-1 font-medium">{product.net_weight}g</span>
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

              {/* Metal Selection - Only show if product has metal_type */}
              {product.metal_type && (
                <div>
                  <h4 className="font-semibold text-primary mb-2">Select Metal</h4>
                  <div className="flex gap-3">
                    {metalOptions.map((metal) => (
                      <button
                        key={metal.id}
                        onClick={() => setSelectedMetal(metal.id)}
                        className={`p-2 border-2 rounded-lg text-center transition-all flex-1 ${
                          selectedMetal === metal.id ? 'border-accent bg-accent/10' : 'border-gray-200'
                        }`}
                      >
                        <div className={`w-6 h-6 ${metal.color} rounded-full mx-auto mb-1`} />
                        <p className="text-xs">{metal.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection - Only show for rings or when applicable */}
              {product.category === 'rings' && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-primary">Select Size</h4>
                    <button className="text-xs text-accent hover:text-primary">Size Guide →</button>
                  </div>
                  <div className="flex gap-2">
                    {sizeOptions.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedSize === size ? 'border-accent bg-accent/10 text-primary font-semibold' : 'border-gray-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <h4 className="font-semibold text-primary mb-2">Quantity</h4>
                <div className="flex items-center border border-gray-300 rounded-lg w-32">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-gray-100">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-gray-100">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="flex items-center gap-2 text-xs"><Shield className="w-3 h-3 text-primary" /> Authenticity</div>
                <div className="flex items-center gap-2 text-xs"><Truck className="w-3 h-3 text-primary" /> Free Shipping</div>
                <div className="flex items-center gap-2 text-xs"><RotateCcw className="w-3 h-3 text-primary" /> 30-Day Returns</div>
                <div className="flex items-center gap-2 text-xs"><Gift className="w-3 h-3 text-primary" /> Gift Box</div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Link 
                  to={`/product/${product.id}`}
                  state={{ fromTrending: fromTrending || product.isTrending || false }}
                  onClick={onClose}
                  className="flex-1 bg-primary text-white py-2.5 rounded-full font-semibold hover:bg-primary/90 text-center transition"
                >
                  View Full Details
                </Link>
                <button 
                  onClick={() => {
                    onClose();
                    onEnquire(product);
                  }}
                  className="flex-1 border-2 border-primary text-primary py-2.5 rounded-full font-semibold hover:bg-primary hover:text-white transition"
                >
                  Enquire Now
                </button>
              </div>

              <div className="flex justify-center gap-4 pt-2">
                <button onClick={() => setIsWishlisted(!isWishlisted)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition">
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                  Add to Wishlist
                </button>
                <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;