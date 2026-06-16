// src/pages/TrendingPage.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  Flame,
  ArrowLeft,
  Grid3x3,
  LayoutList,
} from "lucide-react";
import ProductCard from "../components/product/ProductCard";
import QuickViewModal from "../components/modals/QuickViewModal";
import InquiryModal from "../components/modals/InquiryModal";
import { apiService } from "../services/api";

const TrendingPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedMetal, setSelectedMetal] = useState("all");
  const [selectedPurity, setSelectedPurity] = useState("all");
  const [sortBy, setSortBy] = useState("rank");
  const [summary, setSummary] = useState(null);
  const [filters, setFilters] = useState({ metals: [], purities: [] });

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await apiService.getTrendingProducts();
        console.log("Trending page data:", data);

        if (data) {
          setProducts(data.products || []);
          setFilteredProducts(data.products || []);
          setSummary(data.summary);

          if (data.filters) {
            setFilters({
              metals: data.filters.metals || [],
              purities: data.filters.purities || [],
            });
          }
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching trending products:", error);
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Filter by metal
    if (selectedMetal !== "all") {
      result = result.filter((p) => p.metal_type === selectedMetal);
    }

    // Filter by purity
    if (selectedPurity !== "all") {
      result = result.filter((p) => p.purity === selectedPurity);
    }

    // Sort
    switch (sortBy) {
      case "rank":
        result.sort((a, b) => (a.rank || 999) - (b.rank || 999));
        break;
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result.sort(
          (a, b) => (b.total_quantity_sold || 0) - (a.total_quantity_sold || 0),
        );
        break;
      case "revenue":
        result.sort((a, b) => (b.total_revenue || 0) - (a.total_revenue || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [products, selectedMetal, selectedPurity, sortBy]);

  // Helper function to get image URL
  const getImageUrl = (product) => {
    if (product.image) {
      if (product.image.startsWith('http')) return product.image;
      return `https://jewelerybillingsoftware.com/storage/${product.image}`;
    }
    if (product.imageUrl) {
      if (product.imageUrl.startsWith('http')) return product.imageUrl;
      return `https://jewelerybillingsoftware.com/storage/${product.imageUrl}`;
    }
    return "https://via.placeholder.com/600x600?text=No+Image";
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="h-12 bg-gray-200 rounded w-64 mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="aspect-square bg-gray-200 animate-pulse"></div>
                <div className="p-4 space-y-2">
                  <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
                  <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl">
              <Flame className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary">
                Trending Products
              </h1>
              <p className="text-muted-foreground mt-1">
                Discover what's hot right now
              </p>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        {summary && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <p className="text-sm text-muted-foreground">Total Products</p>
              <p className="text-2xl font-bold text-primary">
                {summary.total_products || 0}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <p className="text-sm text-muted-foreground">Total Orders</p>
              <p className="text-2xl font-bold text-primary">
                {summary.total_orders || 0}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">
                $
                {summary.total_revenue
                  ? parseFloat(summary.total_revenue).toLocaleString()
                  : "0"}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <p className="text-sm text-muted-foreground">
                Total Quantity Sold
              </p>
              <p className="text-2xl font-bold text-primary">
                {summary.total_quantity_sold || 0}
              </p>
            </div>
          </div>
        )}

        {/* Filters and Sort */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Metal Filter */}
            {filters.metals && filters.metals.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">
                  Metal:
                </span>
                <select
                  value={selectedMetal}
                  onChange={(e) => setSelectedMetal(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                >
                  <option value="all">All Metals</option>
                  {filters.metals.map((metal) => (
                    <option key={metal} value={metal}>
                      {metal}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Purity Filter */}
            {filters.purities && filters.purities.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">
                  Purity:
                </span>
                <select
                  value={selectedPurity}
                  onChange={(e) => setSelectedPurity(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                >
                  <option value="all">All Purities</option>
                  {filters.purities.map((purity) => (
                    <option key={purity} value={purity}>
                      {purity}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Sort */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-sm font-medium text-gray-700">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
              >
                <option value="rank">Trending Rank</option>
                <option value="popular">Most Popular</option>
                <option value="revenue">Highest Revenue</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {/* View Mode */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-amber-500 text-white" : "hover:bg-gray-100"}`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-amber-500 text-white" : "hover:bg-gray-100"}`}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Products Count */}
        <div className="mb-4 text-muted-foreground text-sm">
          Showing {filteredProducts.length} trending products
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No trending products found.</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onView={setQuickViewProduct}
                onEnquire={setSelectedProduct}
                fromTrending={true}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex flex-col sm:flex-row gap-4 p-4">
                  <div className="relative w-full sm:w-40 h-40 overflow-hidden rounded-xl">
                    <img
                      src={getImageUrl(product)}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/600x600?text=No+Image";
                      }}
                    />
                    <div className="absolute top-2 left-2">
                      <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        #{product.rank || "Trending"}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-bold text-primary">
                      {product.name}
                    </h3>
                    <p className="text-accent font-semibold tracking-wider text-xs mb-2">
                      {product.metal_type} • {product.purity}
                    </p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl font-bold text-primary">
                        $
                        {typeof product.price === "number"
                          ? product.price.toFixed(2)
                          : product.price}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                      {product.total_quantity_sold > 0 && (
                        <span>Sold: {product.total_quantity_sold} units</span>
                      )}
                      {product.total_orders > 0 && (
                        <span>Orders: {product.total_orders}</span>
                      )}
                      {product.total_revenue > 0 && (
                        <span>
                          Revenue: $
                          {parseFloat(product.total_revenue).toLocaleString()}
                        </span>
                      )}
                    </div>
                    {product.description && (
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                        {product.description}
                      </p>
                    )}
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setQuickViewProduct(product);
                        }}
                        className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition"
                      >
                        Quick View
                      </button>
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="border border-primary text-primary px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onEnquire={setSelectedProduct}
      />
      <InquiryModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};

export default TrendingPage;