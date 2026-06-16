import React, { useState } from 'react';
import ProductCard from '../product/ProductCard';
import QuickViewModal from '../modals/QuickViewModal';
import InquiryModal from '../modals/InquiryModal';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const NewArrivals = () => {
  const newArrivalsRef = useScrollAnimation();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const newArrivals = [
    {
      id: 5,
      name: "Golden Harmony",
      subtitle: "GOLD BANGLES",
      description: "Set of 3 elegant gold bangles with intricate filigree work.",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop",
      badge: "New",
      rating: 4.7,
      reviewCount: 67,
      price: 1899,
      originalPrice: 2499,
      discount: 24,
    },
    {
      id: 6,
      name: "Ruby Radiance",
      subtitle: "RUBY PENDANT",
      description: "Heart-shaped ruby pendant surrounded by diamond halo.",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop",
      badge: "New",
      rating: 4.9,
      reviewCount: 89,
      price: 2799,
      originalPrice: 3599,
      discount: 22,
    },
    {
      id: 7,
      name: "Opal Dream",
      subtitle: "OPAL EARRINGS",
      description: "Australian opal earrings with diamond accents.",
      image: "https://images.unsplash.com/photo-1627225924765-552d49b47b78?w=600&h=600&fit=crop",
      badge: "Just In",
      rating: 4.8,
      reviewCount: 45,
      price: 1599,
      originalPrice: 2199,
      discount: 27,
    },
    {
      id: 8,
      name: "Tanzanite Dream",
      subtitle: "TANZANITE RING",
      description: "Rare tanzanite center stone with diamond accents.",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop",
      badge: "Limited",
      rating: 4.9,
      reviewCount: 34,
      price: 3899,
      originalPrice: 4999,
      discount: 22,
    },
  ];

  return (
    <div ref={newArrivalsRef} className="scroll-animate stagger-2 mb-16">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3">New Arrivals</h2>
        <p className="text-muted-foreground text-sm sm:text-base">Discover our latest creations</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {newArrivals.map((product) => (
          <ProductCard key={product.id} product={product} onView={(p) => setQuickViewProduct(p)} onEnquire={(p) => setSelectedProduct(p)} />
        ))}
      </div>
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} onEnquire={setSelectedProduct} />
      <InquiryModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default NewArrivals;