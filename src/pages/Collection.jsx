// src/pages/Collection.jsx
import React, { memo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  ChevronLeft, ChevronRight, Star, X, Send, Eye, 
  Filter, Grid3x3, LayoutList, ChevronDown, 
  ShoppingBag, Shield, Truck, RotateCcw, Heart,
  Search, SlidersHorizontal, Gift
} from "lucide-react";
import { apiService } from "../services/api";

const Collection = memo(() => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewProduct, setViewProduct] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPrice, setFilterPrice] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  // Helper function to format price
  const formatPrice = (price) => {
    if (price === undefined || price === null || price === '') {
      return '$0.00';
    }
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(numPrice)) {
      return '$0.00';
    }
    return `$${numPrice.toFixed(2)}`;
  };

  // Price ranges for filter
  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "under1000", label: "Under $1,000" },
    { value: "1000-2000", label: "$1,000 - $2,000" },
    { value: "2000-3000", label: "$2,000 - $3,000" },
    { value: "over3000", label: "Over $3,000" },
  ];

  // Fetch products and categories from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch products
        const fetchedProducts = await apiService.getProducts();
        
        // Fetch categories
        const fetchedCategories = await apiService.getCategories();
        
        // Transform products to match component format
        const transformedProducts = fetchedProducts.map(product => ({
          id: product.id,
          name: product.name,
          subtitle: product.subtitle || product.category || "Fine Jewelry",
          description: product.description || "Beautiful handcrafted jewelry piece",
          fullDescription: product.full_description || product.description || "Experience the elegance of our handcrafted jewelry. Each piece is meticulously crafted with attention to detail and quality.",
          image: `https://jewelerybillingsoftware.com/storage/${product.imageUrl}` ,
          category: product.category || "Jewelry",
          type: product.type || product.metal_type?.toLowerCase() || "jewelry",
          badge: product.isNew ? "New Arrival" : (product.isBestseller ? "Best Seller" : ""),
          rating: product.rating || 4.5,
          reviewCount: product.reviewCount || Math.floor(Math.random() * 200) + 10,
          price: typeof product.price === 'string' ? parseFloat(product.price) : product.price,
          originalPrice: product.original_price ? (typeof product.original_price === 'string' ? parseFloat(product.original_price) : product.original_price) : null,
          discount: product.discount || (product.original_price ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0),
          metal: product.metal_type || "Premium Quality",
          gemstone: product.gemstone || "Fine Gemstones",
          weight: product.net_weight ? `${product.net_weight}g` : "Contact for details",
          dimensions: product.dimensions || "Standard",
          inStock: product.inStock !== false,
          sku: product.sku || `SKU-${product.id}`,
          isNew: product.isNew || false,
          isFeatured: product.isFeatured || false,
          metal_type: product.metal_type,
          purity: product.purity
        }));
        
        setProducts(transformedProducts);
        
        // Transform categories
        const categoryNames = ["all", ...new Set(transformedProducts.map(p => p.category).filter(Boolean))];
        setCategories(categoryNames);
        
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Filter and sort products
  const getFilteredProducts = () => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filterCategory !== "all") {
      filtered = filtered.filter(product => product.category === filterCategory);
    }

    // Price filter
    if (filterPrice !== "all") {
      filtered = filtered.filter(product => {
        if (filterPrice === "under1000") return product.price < 1000;
        if (filterPrice === "1000-2000") return product.price >= 1000 && product.price <= 2000;
        if (filterPrice === "2000-3000") return product.price >= 2000 && product.price <= 3000;
        if (filterPrice === "over3000") return product.price > 3000;
        return true;
      });
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
        break;
      case "discount":
        filtered.sort((a, b) => b.discount - a.discount);
        break;
      default:
        filtered.sort((a, b) => (b.isFeatured === a.isFeatured ? 0 : b.isFeatured ? 1 : -1));
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  const handleInquiry = (product) => {
    setSelectedProduct(product);
  };

  const handleViewDetails = (product) => {
    setViewProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const closeViewModal = () => {
    setViewProduct(null);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiService.submitEnquiry({
        product_id: selectedProduct?.id,
        product_name: selectedProduct?.name,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      });
      alert(`Thank you for your interest in ${selectedProduct?.name}! We will contact you soon.`);
      closeModal();
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert("Failed to submit enquiry. Please try again.");
    }
  };

  // Render stars for rating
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

  if (loading) {
    return (
      <section className="mt-12 min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-12 bg-gray-200 rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-2xl mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mt-12 min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-full mb-6">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-600 text-lg mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-12 min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Our Collection
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Discover our exquisite collection of handcrafted jewelry, each piece telling a unique story of artistry and elegance.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Controls */}
            <div className="flex gap-3 w-full lg:w-auto">
              {/* Filter Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-900 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
                <option value="discount">Biggest Discount</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-gray-900 text-white" : "hover:bg-gray-100"}`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-gray-900 text-white" : "hover:bg-gray-100"}`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 p-4 border border-gray-200 rounded-lg bg-white/50 backdrop-blur-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`px-3 py-1 rounded-full text-sm transition-all ${
                          filterCategory === cat
                            ? "bg-gray-900 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {cat === "all" ? "All Products" : cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((range) => (
                      <button
                        key={range.value}
                        onClick={() => setFilterPrice(range.value)}
                        className={`px-3 py-1 rounded-full text-sm transition-all ${
                          filterPrice === range.value
                            ? "bg-gray-900 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-500">
          Showing {filteredProducts.length} of {products.length} products
        </div>

        {/* Products Grid/List View */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden bg-gray-100">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x600?text=No+Image';
                      }}
                    />
                  </div>
                  {product.discount > 0 && (
                    <div className="absolute top-3 right-3">
                      <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        -{product.discount}%
                      </span>
                    </div>
                  )}
                  {product.isNew && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        NEW
                      </span>
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-4 space-y-3">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-lg font-bold text-gray-900">
                        {product.name}
                      </h3>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                      </button>
                    </div>
                    <p className="text-gray-500 font-semibold tracking-wider text-xs mb-1">
                      {product.subtitle}
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      {renderStars(product.rating)}
                      <span className="text-xs text-gray-500">
                        ({product.reviewCount})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewDetails(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1 bg-gray-100 text-gray-900 px-3 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-900 hover:text-white transition-all"
                    >
                      <Eye className="w-3 h-3" />
                      View
                    </button>
                    <button
                      onClick={() => handleInquiry(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1 bg-gray-900 text-white px-3 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all"
                    >
                      <Send className="w-3 h-3" />
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex flex-col sm:flex-row gap-4 p-4">
                  {/* Image */}
                  <div className="relative w-full sm:w-48 h-48 overflow-hidden rounded-xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x200?text=No+Image';
                      }}
                    />
                    {product.discount > 0 && (
                      <div className="absolute top-2 right-2">
                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          -{product.discount}%
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-gray-900">
                          {product.name}
                        </h3>
                        <p className="text-gray-500 font-semibold tracking-wider text-xs">
                          {product.subtitle}
                        </p>
                      </div>
                      <button>
                        <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {renderStars(product.rating)}
                      <span className="text-xs text-gray-500">
                        ({product.reviewCount} reviews)
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                      {product.discount > 0 && (
                        <span className="text-green-600 text-sm font-semibold">
                          Save {formatPrice(product.originalPrice - product.price)}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => handleViewDetails(product)}
                        className="inline-flex items-center gap-2 bg-gray-100 text-gray-900 px-4 py-2 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                      <button
                        onClick={() => handleInquiry(product)}
                        className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full font-semibold hover:bg-gray-800 transition-all"
                      >
                        <Send className="w-4 h-4" />
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setFilterCategory("all");
                setFilterPrice("all");
              }}
              className="mt-4 text-gray-900 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Inquiry Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h3 className="font-serif text-xl font-bold text-gray-900">
                Inquire About {selectedProduct.name}
              </h3>
              <button onClick={closeModal} className="p-1 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none" placeholder="Your full name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none" placeholder="Your phone number" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea name="message" required rows={4} value={formData.message} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none resize-none" placeholder={`I'm interested in the ${selectedProduct.name}...`} />
              </div>
              <button type="submit" className="w-full bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition-all">Send Inquiry</button>
            </form>
          </div>
        </div>
      )}

      {/* Product Details Modal */}
      {viewProduct && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h3 className="font-serif text-2xl font-bold text-gray-900">Product Details</h3>
              <button onClick={closeViewModal} className="p-1 hover:bg-gray-100 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <div className="aspect-square rounded-xl overflow-hidden">
                    <img 
                      src={viewProduct.image} 
                      alt={viewProduct.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x600?text=No+Image';
                      }}
                    />
                  </div>
                  {viewProduct.discount > 0 && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        -{viewProduct.discount}%
                      </span>
                    </div>
                  )}
                </div>
                <div className="space-y-4">
                  <div>
                    <h2 className="font-serif text-3xl font-bold text-gray-900">{viewProduct.name}</h2>
                    <p className="text-gray-500 font-semibold tracking-wider text-sm">{viewProduct.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {renderStars(viewProduct.rating)}
                    <span className="text-sm text-gray-500">{viewProduct.reviewCount} reviews</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-gray-900">{formatPrice(viewProduct.price)}</span>
                    {viewProduct.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">{formatPrice(viewProduct.originalPrice)}</span>
                    )}
                    {viewProduct.discount > 0 && (
                      <span className="text-green-600 text-sm font-semibold">
                        Save {formatPrice(viewProduct.originalPrice - viewProduct.price)}
                      </span>
                    )}
                  </div>
                  <div className="border-t border-b py-4 space-y-2">
                    <h4 className="font-semibold text-gray-900">Specifications</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="text-gray-500">Metal:</span>
                      <span className="font-medium">{viewProduct.metal}</span>
                      <span className="text-gray-500">Gemstone:</span>
                      <span className="font-medium">{viewProduct.gemstone}</span>
                      <span className="text-gray-500">Weight:</span>
                      <span className="font-medium">{viewProduct.weight}</span>
                      <span className="text-gray-500">Dimensions:</span>
                      <span className="font-medium">{viewProduct.dimensions}</span>
                      <span className="text-gray-500">SKU:</span>
                      <span className="font-medium">{viewProduct.sku}</span>
                      <span className="text-gray-500">Stock:</span>
                      <span className={`font-medium ${viewProduct.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {viewProduct.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Description</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{viewProduct.fullDescription}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="w-4 h-4 text-gray-900" />
                      <span>Authenticity Guaranteed</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Truck className="w-4 h-4 text-gray-900" />
                      <span>Free Shipping</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <RotateCcw className="w-4 h-4 text-gray-900" />
                      <span>30-Day Returns</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Gift className="w-4 h-4 text-gray-900" />
                      <span>Gift Box Included</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => { 
                      closeViewModal(); 
                      handleInquiry(viewProduct); 
                    }} 
                    className="w-full bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition-all"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        .animate-scale-in { animation: scaleIn 0.3s ease-out; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </section>
  );
});

export default Collection;