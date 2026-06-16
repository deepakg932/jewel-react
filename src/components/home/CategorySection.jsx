// src/components/CategorySection.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Gem } from 'lucide-react';
import { apiService } from '../../services/api';

const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("Fetching categories...");
        const fetchedCategories = await apiService.getCategories();
        console.log("Raw fetched categories:", fetchedCategories);
        
        if (!fetchedCategories || fetchedCategories.length === 0) {
          console.log("No categories received from API");
          setLoading(false);
          return;
        }
        
        // Filter only active categories and map to required format
        const formattedCategories = fetchedCategories
          .filter(category => category.is_active !== 0) // Only active categories
          .map((category) => ({
            id: category.id,
            name: category.name,
            slug: category.slug || category.name?.toLowerCase().replace(/ /g, '-'),
            image: category.imageUrl,
            product_count: category.product_count || 0,
            description: category.description,
          }));
        
        console.log("Formatted categories:", formattedCategories);
        setCategories(formattedCategories);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setLoading(false);
      }
    };
    
    fetchCategories();
  }, []);

  // Get image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `https://jewelerybillingsoftware.com/storage/${imagePath}`;
  };

  if (loading) {
    return (
      <div className="mb-16">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-rose-50 rounded-full px-4 py-1.5 mb-4 mx-auto w-fit">
            <div className="w-4 h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="w-32 h-3 bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div className="h-8 w-48 bg-gray-200 rounded mx-auto mb-3 animate-pulse"></div>
          <div className="h-4 w-64 bg-gray-200 rounded mx-auto animate-pulse"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-3 sm:p-4 text-center shadow-sm">
              <div className="aspect-square overflow-hidden rounded-lg mb-2 sm:mb-3 bg-gray-200 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mx-auto mb-2"></div>
              <div className="h-3 bg-gray-200 rounded animate-pulse w-16 mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return null; // Don't show section if no categories
  }

  return (
    <div className="mb-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-rose-50 rounded-full px-4 py-1.5 mb-4">
          <Sparkles className="w-4 h-4 text-rose-500" />
          <span className="text-xs font-medium text-rose-600 uppercase tracking-wider">Curated Collections</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Shop by Category</h2>
        <p className="text-gray-500">Find your perfect piece from our carefully curated collections</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 max-w-5xl mx-auto">
        {categories.map((cat) => (
          <Link 
            key={cat.id} 
            to={`/collection/${cat.slug}`} 
            className="group transition-all duration-300 hover:scale-105"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 p-3 sm:p-4 text-center">
              <div className="aspect-square overflow-hidden rounded-lg mb-2 sm:mb-3 bg-gradient-to-br from-gray-100 to-gray-200">
                {cat.image ? (
                  <img 
                    src={getImageUrl(cat.image)} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    loading="lazy" 
                    onError={(e) => {
                      e.target.src = "https://placehold.co/400x400?text=" + cat.name;
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-rose-100 to-amber-100 flex items-center justify-center">
                    <Gem className="w-8 h-8 text-rose-400" />
                  </div>
                )}
              </div>
              <h3 className="font-serif text-xs sm:text-sm font-semibold text-gray-900 tracking-wider">
                {cat.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {cat.product_count} {cat.product_count === 1 ? 'product' : 'products'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;