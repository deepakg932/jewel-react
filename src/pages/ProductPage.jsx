// src/pages/ProductPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import {
  Star,
  Heart,
  Share2,
  Shield,
  Truck,
  RotateCcw,
  Gift,
  Minus,
  Plus,
  ArrowLeft,
  TrendingUp,
} from "lucide-react";
import ProductTabs from "../components/product/ProductTabs";
import ProductOptions from "../components/product/ProductOptions";
import InquiryModal from "../components/modals/InquiryModal";
import { apiService } from "../services/api";

const ProductPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showInquiry, setShowInquiry] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isTrending, setIsTrending] = useState(false);

  // Check if coming from trending page or if product data was passed
  const fromTrending = location.state?.fromTrending || false;
  const passedProduct = location.state?.product || null;

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        console.log(`Fetching product with ID: ${id}`);
        console.log("From trending:", fromTrending);
        console.log("Passed product:", passedProduct);

        let foundProduct = null;
        let isTrendingProduct = false;

        // FIRST: Check if we have product data passed from the modal
        if (passedProduct && passedProduct.id === parseInt(id)) {
          console.log("✅ Using product data passed from modal");
          foundProduct = passedProduct;
          isTrendingProduct = passedProduct.isTrending || false;
        }

        // SECOND: If coming from trending, try trending API first
        if (!foundProduct && fromTrending) {
          const trendingData = await apiService.getTrendingProducts();
          if (trendingData && trendingData.products) {
            const trendingProduct = trendingData.products.find(
              (p) => p.id === parseInt(id)
            );
            if (trendingProduct) {
              foundProduct = trendingProduct;
              isTrendingProduct = true;
              console.log("✅ Found in trending products");
            }
          }
        }

        // THIRD: If not found in trending or not from trending, check regular products
        if (!foundProduct) {
          const allProducts = await apiService.getProducts();
          console.log("All products:", allProducts);
          foundProduct = allProducts.find((p) => p.id === Number(id));
          console.log("Found in regular products:", foundProduct);
        }

        if (foundProduct) {
          // Format product data
          const formattedProduct = {
            id: foundProduct.id,
            name: foundProduct.name || "Product",
            subtitle: foundProduct.metal_type || "JEWELRY",
            description: foundProduct.description || "",
            image: foundProduct.image || foundProduct.imageUrl,
            price: foundProduct.price || 0,
            originalPrice: foundProduct.originalPrice || null,
            discount: foundProduct.discount || 0,
            rating: foundProduct.rating || 4.5,
            reviewCount: foundProduct.reviewCount || Math.floor(Math.random() * 200) + 50,
            isNew: foundProduct.isNew || false,
            metal_type: foundProduct.metal_type,
            purity: foundProduct.purity,
            net_weight: foundProduct.net_weight,
            sku: foundProduct.sku,
            category: foundProduct.category,
            inStock: foundProduct.inStock !== undefined ? foundProduct.inStock : true,
            isTrending: isTrendingProduct || foundProduct.isTrending || false,
            rank: foundProduct.rank || null,
            total_quantity_sold: foundProduct.total_quantity_sold || 0,
            total_orders: foundProduct.total_orders || 0,
            total_revenue: foundProduct.total_revenue || 0,
          };

          console.log("Formatted product:", formattedProduct);
          setProduct(formattedProduct);
          setIsTrending(isTrendingProduct || foundProduct.isTrending || false);
        } else {
          console.log("Product not found");
          setProduct(null);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
        setShowInquiry(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id, fromTrending, passedProduct]);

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

  const handleEnquireClick = () => {
    setShowInquiry(true);
  };

  const handleCloseInquiry = () => {
    setShowInquiry(false);
  };

  // Get image URL
  const getImageUrl = () => {
    if (!product) return "";
    if (product.image) {
      if (product.image.startsWith('http')) return product.image;
      return `https://jewelerybillingsoftware.com/storage/${product.image}`;
    }
    return "https://via.placeholder.com/600x600?text=No+Image";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-8 bg-gray-200 rounded w-32 mb-6 animate-pulse"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="aspect-square bg-gray-200 rounded-2xl animate-pulse"></div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-gray-200 rounded-lg animate-pulse"
                  ></div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
              <div className="h-12 bg-gray-200 rounded w-1/3 animate-pulse"></div>
              <div className="h-24 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-silk py-12 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">
            Product Not Found
          </h2>
          <p className="text-muted-foreground mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to={isTrending || fromTrending ? "/trending" : "/collection/all"}
            className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition"
          >
            {isTrending || fromTrending ? "Back to Trending" : "Browse Products"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dynamic Back Button */}
        <Link
          to={isTrending || fromTrending ? "/trending" : "/collection/all"}
          state={{ fromTrending: isTrending || fromTrending }}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> 
          {isTrending || fromTrending ? "Back to Trending" : "Back to Shop"}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={getImageUrl()}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error("Image failed to load:", getImageUrl());
                  e.target.src = "https://via.placeholder.com/600x600?text=No+Image";
                }}
              />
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
              {product.isNew && !product.isTrending && (
                <div className="absolute top-4 left-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    NEW
                  </span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-80 transition"
                >
                  <img
                    src={getImageUrl()}
                    alt={`${product.name} view ${i}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/600x600?text=No+Image";
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-2">
                {product.name}
              </h1>
              <p className="text-accent font-semibold tracking-wider text-sm">
                {product.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {renderStars(product.rating)}
              <span className="text-sm text-muted-foreground">
                {product.reviewCount} customer reviews
              </span>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-3xl font-bold text-primary">
                ${typeof product.price === "number"
                  ? product.price.toLocaleString()
                  : product.price}
              </span>
              {product.originalPrice &&
                product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      ${typeof product.originalPrice === "number"
                        ? product.originalPrice.toLocaleString()
                        : product.originalPrice}
                    </span>
                    <span className="text-green-600 font-semibold">
                      Save ${(product.originalPrice - product.price).toLocaleString()}
                    </span>
                  </>
                )}
            </div>

            {/* Trending Stats */}
            {product.isTrending && (
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-orange-700 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Trending Product
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2 text-sm">
                  {product.total_quantity_sold > 0 && (
                    <div>
                      <span className="text-muted-foreground">Units Sold:</span>
                      <span className="ml-1 font-semibold text-orange-600">
                        {product.total_quantity_sold}
                      </span>
                    </div>
                  )}
                  {product.total_orders > 0 && (
                    <div>
                      <span className="text-muted-foreground">Orders:</span>
                      <span className="ml-1 font-semibold text-orange-600">
                        {product.total_orders}
                      </span>
                    </div>
                  )}
                  {product.total_revenue > 0 && (
                    <div>
                      <span className="text-muted-foreground">Revenue:</span>
                      <span className="ml-1 font-semibold text-orange-600">
                        ${parseFloat(product.total_revenue).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {product.rank && (
                    <div>
                      <span className="text-muted-foreground">Rank:</span>
                      <span className="ml-1 font-semibold text-orange-600">
                        #{product.rank}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Product Specifications */}
            {(product.metal_type ||
              product.purity ||
              product.net_weight ||
              product.sku) && (
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h3 className="font-semibold text-primary">
                  Product Specifications
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {product.metal_type && (
                    <div>
                      <span className="text-muted-foreground">Metal Type:</span>
                      <span className="ml-1 font-medium">
                        {product.metal_type}
                      </span>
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
                      <span className="ml-1 font-medium">
                        {product.net_weight} g
                      </span>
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

            {product.description && (
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            )}

            <ProductOptions onOptionsChange={setSelectedOptions} />

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleEnquireClick}
                className="flex-1 bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary/90 transition"
              >
                Enquire Now
              </button>

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="p-3 border border-gray-300 rounded-full hover:border-primary hover:text-primary transition group"
              >
                <Heart
                  className={`w-5 h-5 transition ${isWishlisted ? "fill-red-500 text-red-500" : "group-hover:text-primary"}`}
                />
              </button>

              <button className="p-3 border border-gray-300 rounded-full hover:border-primary hover:text-primary transition group">
                <Share2 className="w-5 h-5 group-hover:text-primary" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-4 h-4 text-primary" /> Authenticity Guaranteed
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Truck className="w-4 h-4 text-primary" /> Free Shipping
              </div>
              <div className="flex items-center gap-2 text-sm">
                <RotateCcw className="w-4 h-4 text-primary" /> 30-Day Returns
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Gift className="w-4 h-4 text-primary" /> Gift Box Included
              </div>
            </div>
          </div>
        </div>

        <ProductTabs product={product} />
      </div>

      {/* Inquiry Modal */}
      {showInquiry && (
        <InquiryModal product={product} onClose={handleCloseInquiry} />
      )}
    </section>
  );
};

export default ProductPage;