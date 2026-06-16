// src/components/home/TrendingProducts.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight, Flame } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import QuickViewModal from '../modals/QuickViewModal';
import InquiryModal from '../modals/InquiryModal';
import { apiService } from '../../services/api';

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await apiService.getTrendingProducts();
        console.log('Trending products:', data);
        if (data && data.products) {
          // Ensure products have isTrending flag set
          const productsWithTrending = data.products.slice(0, 4).map(p => ({
            ...p,
            isTrending: true // Ensure this flag is set
          }));
          setProducts(productsWithTrending);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching trending products:', error);
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  if (loading) {
    return (
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-64 mt-2 animate-pulse"></div>
          </div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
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
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-orange-500" />
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
              Trending Now
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base mt-1">
            Most popular pieces loved by our customers
          </p>
        </div>
        <Link 
          to="/trending" 
          className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors group"
        >
          <span className="text-sm font-medium">View All</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="relative">
            {/* Trending Badge */}
            <div className="absolute top-3 left-3 z-10">
              <div className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                <TrendingUp className="w-3 h-3" />
                Trending
              </div>
            </div>
            {product.rank && (
              <div className="absolute top-3 right-3 z-10">
                <div className="bg-black/70 text-white px-2 py-1 rounded-full text-xs font-bold">
                  #{product.rank}
                </div>
              </div>
            )}
            <ProductCard 
              product={product} 
              onView={(p) => {
                // Ensure the product passed to QuickViewModal has isTrending flag
                setQuickViewProduct({ ...p, isTrending: true });
              }} 
              onEnquire={setSelectedProduct}
              fromTrending={true}
            />
          </div>
        ))}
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
    </div>
  );
};

export default TrendingProducts;