// src/components/BestSellers.jsx
import React, { useState, useEffect } from 'react';
import ProductCard from '../product/ProductCard';
import QuickViewModal from '../modals/QuickViewModal';
import InquiryModal from '../modals/InquiryModal';
import { Link } from 'react-router-dom';
import { apiService } from '../../services/api';

const BestSellers = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log("Fetching best sellers...");
        const fetchedProducts = await apiService.getProducts();
        console.log("Raw fetched products:", fetchedProducts);
        
        if (!fetchedProducts || fetchedProducts.length === 0) {
          console.log("No products received from API");
          setLoading(false);
          return;
        }
        
        // Format products for display
        const formattedProducts = fetchedProducts.map((product, index) => ({
          id: product.id,
          name: product.name || "Product",
          subtitle: product.metal_type || "JEWELRY",
          description: product.description || "",
          image: product.imageUrl ,
          badge: index < 4 ? ["Best Seller", "Top Rated", "Best Seller", "Limited Edition"][index % 4] : "New Arrival",
          rating: product.rating || 4.5,
          reviewCount: product.reviewCount || Math.floor(Math.random() * 200) + 50,
          price: product.price || 0,
          originalPrice: product.originalPrice || Math.round((product.price || 0) * 1.3),
          discount: product.discount || Math.floor(Math.random() * 30) + 10,
          metal_type: product.metal_type,
          purity: product.purity,
          net_weight: product.net_weight,
          sku: product.sku,
        }));
        
        // Get first 4 products as best sellers
        const bestSellers = formattedProducts.slice(0, 4);
        console.log("Best sellers:", bestSellers);
        setProducts(bestSellers);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="mb-16">
        <div className="text-center mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3">Best Sellers</h2>
          <p className="text-muted-foreground text-sm sm:text-base">Our most loved pieces, chosen by thousands</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg">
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
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <div className="mb-16">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3">Best Sellers</h2>
        <p className="text-muted-foreground text-sm sm:text-base">Our most loved pieces, chosen by thousands</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onView={(p) => setQuickViewProduct(p)} 
            onEnquire={(p) => setSelectedProduct(p)} 
          />
        ))}
      </div>
      <div className="text-center mt-8">
        <Link to="/collection/all" className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all duration-300">
          View All Products
        </Link>
      </div>
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} onEnquire={setSelectedProduct} />
      <InquiryModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default BestSellers;