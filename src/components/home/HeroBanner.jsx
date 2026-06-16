// src/components/HeroBanner.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { apiService } from '../../services/api';

const HeroBanner = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch banners from API only
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        console.log("Fetching banners...");
        const fetchedBanners = await apiService.getBanners();
        console.log("Raw fetched banners:", fetchedBanners);
        
        if (!fetchedBanners || fetchedBanners.length === 0) {
          console.log("No banners received from API");
          setLoading(false);
          return;
        }
        
        const formattedBanners = fetchedBanners.map((banner) => {
          console.log("Processing banner:", banner);
          return {
            id: banner.id,
            title: banner.title || "Untitled",
            subtitle: banner.subtitle || "",
            description: banner.subtitle || "",
            cta: banner.ctaText || "",
            image: banner.imageUrl || "",
          };
        });
        
        console.log("Formatted banners:", formattedBanners);
        setBanners(formattedBanners);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching banners:", error);
        setLoading(false);
      }
    };
    
    fetchBanners();
  }, []);

  // Auto-rotate banners only if banners exist
  useEffect(() => {
    if (banners.length === 0) return;
    
    console.log("Setting up auto-rotate, banners count:", banners.length);
    const interval = setInterval(() => {
      setCurrentBanner((prev) => {
        const next = (prev + 1) % banners.length;
        console.log("Rotating to banner:", next);
        return next;
      });
    }, 5000);
    
    return () => {
      console.log("Clearing interval");
      clearInterval(interval);
    };
  }, [banners.length]);

  if (loading) {
    return (
      <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (banners.length === 0) {
    console.log("No banners to display");
    return (
      <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">No banners available</p>
        </div>
      </div>
    );
  }

  console.log("Rendering banners, current:", currentBanner);
  console.log("Banners data:", banners);

  return (
    <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] overflow-hidden">
      {banners.map((banner, idx) => (
        <div
          key={banner.id || idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentBanner ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {banner.image ? (
            <img 
              src={banner.image} 
              alt={banner.title || "Banner"} 
              className="absolute inset-0 w-full h-full object-cover" 
              loading="lazy" 
              onError={(e) => {
                console.error("Image failed to load:", banner.image);
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-pink-900"></div>
          )}
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl text-white">
                {banner.subtitle && (
                  <h2 className="text-sm sm:text-base font-semibold tracking-wider mb-4 animate-fade-in-up">
                    {banner.subtitle}
                  </h2>
                )}
                {banner.title && (
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 animate-fade-in-up animation-delay-200">
                    {banner.title}
                  </h1>
                )}
                {banner.cta && (
                  <Link 
                    to="#" 
                    className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-600"
                  >
                    {banner.cta}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {banners.length > 1 && (
        <>
          <button 
            onClick={() => setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)} 
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-2 rounded-full transition-all duration-300 z-20"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button 
            onClick={() => setCurrentBanner((prev) => (prev + 1) % banners.length)} 
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-2 rounded-full transition-all duration-300 z-20"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {banners.map((_, idx) => (
              <button 
                key={idx} 
                onClick={() => setCurrentBanner(idx)} 
                className={`transition-all duration-300 ${
                  idx === currentBanner ? "w-8 h-2 bg-white" : "w-2 h-2 bg-white/50 hover:bg-white/80"
                } rounded-full`} 
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroBanner;