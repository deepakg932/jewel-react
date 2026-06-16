// src/pages/CategoryPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Filter,
  Grid3x3,
  LayoutList,
  Star,
  ArrowLeft,
  Sparkles,
  Gem,
} from "lucide-react";
import ProductCard from "../components/product/ProductCard";
import QuickViewModal from "../components/modals/QuickViewModal";
import InquiryModal from "../components/modals/InquiryModal";
import { apiService } from "../services/api";

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState("all");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryInfo, setCategoryInfo] = useState(null);
  const [allCategories, setAllCategories] = useState([]);

  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "under50000", label: "Under ₹50,000" },
    { value: "50000-100000", label: "₹50,000 - ₹1,00,000" },
    { value: "100000-200000", label: "₹1,00,000 - ₹2,00,000" },
    { value: "over200000", label: "Over ₹2,00,000" },
  ];

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
  ];

  // Fetch all categories
  const fetchAllCategories = async () => {
    try {
      const categoriesData = await apiService.getCategories();
      console.log("All categories fetched:", categoriesData);
      setAllCategories(categoriesData);
      return categoriesData;
    } catch (error) {
      console.error("Error fetching categories:", error);
      return [];
    }
  };

  // Fetch products by category
  const fetchProductsByCategory = async (categoryId, categoryName) => {
    setLoading(true);
    try {
      const result = await apiService.getProductsByCategory(categoryId);
      console.log(`Products for ${categoryName}:`, result);

      if (result.products && result.products.length > 0) {
        const formattedProducts = result.products.map((product, index) => ({
          id: product.id,
          name: product.name,
          subtitle: product.metal_type || "JEWELRY",
          description: product.description || "",
          image: product.imageUrl,
          badge:
            index < 4
              ? ["Best Seller", "Top Rated", "Best Seller", "Limited Edition"][
                  index % 4
                ]
              : "New Arrival",
          rating: product.rating || 4.5,
          reviewCount:
            product.reviewCount || Math.floor(Math.random() * 200) + 50,
          price: product.price || 0,
          originalPrice:
            product.originalPrice || Math.round((product.price || 0) * 1.3),
          discount: product.discount || Math.floor(Math.random() * 30) + 10,
          category: categoryName?.toLowerCase(),
          category_id: categoryId,
          category_name: categoryName,
          metal_type: product.metal_type,
          purity: product.purity,
          net_weight: product.net_weight,
          sku: product.sku,
          isFeatured: index < 3,
        }));
        setProducts(formattedProducts);
        setCategoryInfo(result.category);
      } else {
        setProducts([]);
        toast.info(`No products found in ${categoryName} category`);
      }
    } catch (error) {
      console.error("Error fetching category products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all products
  const fetchAllProducts = async () => {
    setLoading(true);
    try {
      const fetchedProducts = await apiService.getProducts();
      const formattedProducts = fetchedProducts.map((product, index) => ({
        id: product.id,
        name: product.name || "Product",
        subtitle: product.metal_type || "JEWELRY",
        description: product.description || "",
        image: product.imageUrl,
        badge:
          index < 4
            ? ["Best Seller", "Top Rated", "Best Seller", "Limited Edition"][
                index % 4
              ]
            : "New Arrival",
        rating: product.rating || 4.5,
        reviewCount:
          product.reviewCount || Math.floor(Math.random() * 200) + 50,
        price: product.price || 0,
        originalPrice:
          product.originalPrice || Math.round((product.price || 0) * 1.3),
        discount: product.discount || Math.floor(Math.random() * 30) + 10,
        category: product.category || "jewellery",
        category_id: product.category_id,
        category_name: product.category_name,
        metal_type: product.metal_type,
        purity: product.purity,
        net_weight: product.net_weight,
        sku: product.sku,
        isFeatured: index < 3,
      }));
      setProducts(formattedProducts);
      setCategoryInfo(null);
    } catch (error) {
      console.error("Error fetching all products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Load data based on category param
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      // First fetch all categories
      const categoriesData = await fetchAllCategories();

      if (category && category !== "all") {
        // Find category by slug or name
        const matchedCategory = categoriesData.find(
          (cat) =>
            cat.slug === category ||
            cat.name?.toLowerCase() === category?.toLowerCase(),
        );

        if (matchedCategory) {
          console.log("Matched category:", matchedCategory);
          await fetchProductsByCategory(
            matchedCategory.id,
            matchedCategory.name,
          );
        } else {
          console.log("No category found, fetching all products");
          await fetchAllProducts();
        }
      } else {
        // Fetch all products for 'all' category
        await fetchAllProducts();
      }
    };

    loadData();
  }, [category]);

  const getFilteredProducts = () => {
    let filtered = [...products];

    // Price filter
    if (priceRange !== "all") {
      filtered = filtered.filter((p) => {
        const price = parseFloat(p.price);
        if (priceRange === "under50000") return price < 50000;
        if (priceRange === "50000-100000")
          return price >= 50000 && price <= 100000;
        if (priceRange === "100000-200000")
          return price >= 100000 && price <= 200000;
        if (priceRange === "over200000") return price > 200000;
        return true;
      });
    }

    // Rating filter
    if (ratingFilter > 0) {
      filtered = filtered.filter((p) => p.rating >= ratingFilter);
    }

    // Sorting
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
        filtered.sort((a, b) => (b.id || 0) - (a.id || 0));
        break;
      default:
        filtered.sort((a, b) =>
          b.isFeatured === a.isFeatured ? 0 : b.isFeatured ? 1 : -1,
        );
    }
    return filtered;
  };

  const filteredProducts = getFilteredProducts();
  const categoryName =
    categoryInfo?.name ||
    (category === "all"
      ? "All Products"
      : category?.charAt(0).toUpperCase() + category?.slice(1) || "Products");

  // Format price for display
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Get image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `${imagePath}`;
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <div className="h-6 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
            <div className="h-12 bg-gray-200 rounded w-64 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="aspect-square bg-gray-200 animate-pulse"></div>
                <div className="p-4 space-y-2">
                  <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3"></div>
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
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-rose-500 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-rose-50 rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span className="text-xs font-medium text-rose-600 uppercase tracking-wider">
                {categoryInfo?.type || "Luxury"} Collection
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
              {categoryName}
            </h1>
            {categoryInfo && categoryInfo.description && (
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                {categoryInfo.description}
              </p>
            )}
            {!categoryInfo && category !== "all" && (
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Discover our exquisite collection of{" "}
                {categoryName.toLowerCase()}
              </p>
            )}
            {category === "all" && (
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Explore our complete collection of timeless jewelry pieces
              </p>
            )}
          </div>
        </div>

        {/* Category Navigation */}
        {allCategories.length > 0 && (
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-3 pb-2">
              <Link
                to="/collection/all"
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 whitespace-nowrap ${
                  !category || category === "all"
                    ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                All Products
              </Link>
              {allCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/collection/${cat.slug || cat.name?.toLowerCase().replace(/ /g, "-")}`}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 whitespace-nowrap ${
                    category ===
                    (cat.slug || cat.name?.toLowerCase().replace(/ /g, "-"))
                      ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Toolbar */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center">
            <div className="flex gap-3 w-full lg:w-auto">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm hover:border-rose-400 transition-all duration-300"
              >
                <Filter className="w-4 h-4" /> Filters
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
                />
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-gray-200 rounded-full px-4 py-2 bg-white focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all duration-300"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <div className="flex border border-gray-200 rounded-full overflow-hidden bg-white">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 px-3 transition-all duration-300 ${viewMode === "grid" ? "bg-rose-500 text-white" : "hover:bg-gray-100"}`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 px-3 transition-all duration-300 ${viewMode === "list" ? "bg-rose-500 text-white" : "hover:bg-gray-100"}`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                    <Gem className="w-4 h-4 text-rose-500" />
                    Price Range
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((range) => (
                      <button
                        key={range.value}
                        onClick={() => setPriceRange(range.value)}
                        className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                          priceRange === range.value
                            ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Rating
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[0, 4, 4.5, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setRatingFilter(rating)}
                        className={`px-4 py-2 rounded-full text-sm transition-all duration-300 flex items-center gap-1 ${
                          ratingFilter === rating
                            ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {rating === 0 ? "All Ratings" : `${rating}+ Stars`}
                        {rating > 0 && (
                          <Star className="w-3 h-3 fill-current" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 pb-2 border-b border-gray-100">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-700">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>
        </div>

        {/* Products Display */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-rose-50 rounded-full mb-4">
              <Gem className="w-8 h-8 text-rose-500" />
            </div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters</p>
            <button
              onClick={() => {
                setPriceRange("all");
                setRatingFilter(0);
                setSortBy("featured");
              }}
              className="px-6 py-2.5 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-all duration-300"
            >
              Clear all filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  price: formatPrice(product.price),
                  originalPrice: product.originalPrice
                    ? formatPrice(product.originalPrice)
                    : null,
                  image: getImageUrl(product.image),
                }}
                onView={() => setQuickViewProduct(product)}
                onEnquire={() => setSelectedProduct(product)}
              />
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
                  <div className="relative w-full sm:w-40 h-40 overflow-hidden rounded-xl">
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src =
                          "https://placehold.co/400x400?text=Product";
                      }}
                    />
                    {product.discount > 0 && (
                      <div className="absolute top-2 right-2">
                        <span className="bg-rose-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          -{product.discount}%
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-bold text-gray-900">
                      {product.name}
                    </h3>
                    <p className="text-rose-500 font-semibold tracking-wider text-xs mb-2">
                      {product.subtitle}
                    </p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <span className="text-sm text-gray-400 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                    </div>
                    {product.description && (
                      <p className="text-gray-500 text-sm line-clamp-2 mb-3">
                        {product.description}
                      </p>
                    )}
                    <div className="flex gap-3">
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-rose-500 transition-all duration-300"
                      >
                        Quick View
                      </button>
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="border-2 border-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold hover:border-rose-400 hover:text-rose-500 transition-all duration-300"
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

      {/* Modals */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onEnquire={setSelectedProduct}
      />
      <InquiryModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </section>
  );
};

export default CategoryPage;
