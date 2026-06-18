import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Grid3x3, LayoutList, Sparkles } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import QuickViewModal from '../components/modals/QuickViewModal';
import { apiService } from '../services/api';

const LatestPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const fetchLatest = async () => {
      setLoading(true);
      try {
        const data = await apiService.getLatestProducts(1, 50);
        if (data && data.products) {
          setProducts(data.products);
          setFilteredProducts(data.products);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching latest products:', error);
        setLoading(false);
      }
    };
    fetchLatest();
  }, []);

  useEffect(() => {
    let result = [...products];
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default: // newest by id desc
        result.sort((a, b) => b.id - a.id);
        break;
    }
    setFilteredProducts(result);
  }, [products, sortBy]);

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
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg">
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
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary">Latest Arrivals</h1>
              <p className="text-muted-foreground mt-1">Fresh pieces added to our collection</p>
            </div>
          </div>
        </div>

        {/* Sort & View */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100'}`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-amber-500 text-white' : 'hover:bg-gray-100'}`}
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mb-4 text-muted-foreground text-sm">Showing {filteredProducts.length} products</div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No latest products found.</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onView={setQuickViewProduct}
                fromLatest={true}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="flex flex-col sm:flex-row gap-4 p-4">
                  <div className="relative w-full sm:w-40 h-40 overflow-hidden rounded-xl">
                    <img
                      src={product.imageUrl || 'https://via.placeholder.com/600x600?text=No+Image'}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => (e.target.src = 'https://via.placeholder.com/600x600?text=No+Image')}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-bold text-primary">{product.name}</h3>
                    <p className="text-accent font-semibold tracking-wider text-xs mb-2">
                      {product.metal_type || 'Jewelry'} {product.purity ? `• ${product.purity}` : ''}
                    </p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl font-bold text-primary">
                        ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                      </span>
                    </div>
                    {product.description && (
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-3">{product.description}</p>
                    )}
                    <div className="flex gap-3">
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition"
                      >
                        Quick View
                      </button>
                      <button
                        onClick={() => navigate('/enquiry', { state: { product } })}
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
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </section>
  );
};

export default LatestPage;