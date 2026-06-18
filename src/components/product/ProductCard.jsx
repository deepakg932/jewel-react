// src/components/product/ProductCard.jsx
import React, { useState } from "react";
import { Eye, Send, Star, Heart, TrendingUp } from "lucide-react";
import { Link, useNavigate } from "react-router-dom"; // Add useNavigate
import imagePls from "../../assest/ChatGPT Image Jun 18, 2026, 11_13_51 AM.png"

const ProductCard = ({ product, onView, onEnquire, fromTrending = false }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const navigate = useNavigate(); // For navigation

  console.log("ProductCard product:", product);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <Star
            key={`full-${i}`}
            className="w-4 h-4 fill-yellow-400 text-yellow-400"
          />
        ))}
        {hasHalfStar && (
          <Star
            className="w-4 h-4 fill-yellow-400 text-yellow-400"
            fillOpacity={0.5}
          />
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
      </div>
    );
  };

  // Get the correct image URL
  const getImageUrl = () => {
    if (product.image) {
      return `https://jewelerybillingsoftware.com/storage/${product.image}`;
    }
    if (product.imageUrl) {
      if (product.imageUrl.startsWith('http')) {
        return product.imageUrl;
      }
      return `https://jewelerybillingsoftware.com/storage/${product.imageUrl}`;
    }
    return imagePls
  };

  const imageUrl = getImageUrl();

  // Handle Enquire click - navigate to enquiry page with product data
  const handleEnquire = () => {
    navigate('/enquiry', { state: { product } });
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="relative overflow-hidden bg-gray-100">
        <Link
          to={`/product/${product.id}`}
          state={{ fromTrending: fromTrending || false }}
        >
          <div className="aspect-[5/5] overflow-hidden">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
              onError={(e) => {
                console.error("Image failed to load:", e);
               
              }}
            />
          </div>
        </Link>

        {/* Trending Badge */}
        {(product.isTrending || product.rank) && (
          <div className="absolute top-3 left-3">
            <span className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              <TrendingUp className="w-3 h-3" />
              Trending {product.rank ? `#${product.rank}` : ''}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-primary hover:text-white transition z-10"
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`}
          />
        </button>

        {/* Badge */}
        {product.badge && !product.isTrending && (
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-semibold">
              {product.badge}
            </span>
          </div>
        )}

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              -{product.discount}%
            </span>
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <Link
          to={`/product/${product.id}`}
          state={{ fromTrending: fromTrending || false }}
        >
          <h3 className="font-serif text-lg font-bold text-primary hover:text-accent transition line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-accent font-semibold tracking-wider text-xs">
          {product.subtitle || product.metal_type || "JEWELRY"}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          {renderStars(product.rating || 4.5)}
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount || 0})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary">
            ${typeof product.price === 'number' ? product.price.toLocaleString() : product.price}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-muted-foreground line-through">
              ${typeof product.originalPrice === 'number' ? product.originalPrice.toLocaleString() : product.originalPrice}
            </span>
          )}
        </div>

        {/* Metal/Purity Info */}
        {(product.metal_type || product.purity) && (
          <div className="flex gap-2 text-xs text-muted-foreground">
            {product.metal_type && <span>{product.metal_type}</span>}
            {product.purity && <span>• {product.purity}</span>}
          </div>
        )}

        {/* Trending Stats (only for trending products) */}
        {product.isTrending && product.total_quantity_sold > 0 && (
          <div className="flex gap-3 text-xs text-orange-600">
            <span>🔥 {product.total_quantity_sold} sold</span>
            {product.total_orders > 0 && <span>• {product.total_orders} orders</span>}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onView(product)}
            className="flex-1 inline-flex items-center justify-center gap-1 bg-gray-100 text-primary px-3 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition-all duration-300"
          >
            <Eye className="w-3 h-3" /> Quick View
          </button>
          <button
            onClick={handleEnquire}  // Navigate to enquiry page
            className="flex-1 inline-flex items-center justify-center gap-1 bg-primary text-white px-3 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all duration-300"
          >
            <Send className="w-3 h-3" /> Enquire
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;