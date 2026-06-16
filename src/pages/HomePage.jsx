// src/pages/HomePage.jsx
import React from 'react';
import HeroBanner from '../components/home/HeroBanner';
import CategorySection from '../components/home/CategorySection';
import BestSellers from '../components/home/BestSellers';
import NewArrivals from '../components/home/NewArrivals';
import TrendingProducts from '../components/home/TrendingProducts'; // Import Trending
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import BlogSection from '../components/home/BlogSection';
import TrustSignals from '../components/common/TrustSignals';
import OfferSection from '../components/home/OfferSection';

const HomePage = () => {
  return (
    <main>
      <HeroBanner />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <CategorySection />
        <OfferSection />
        <TrendingProducts /> {/* Added Trending Section */}
        <BestSellers />
        <NewArrivals />
        <Features />
        <Testimonials />
        <BlogSection />
        <Newsletter />
      </div>
      <TrustSignals />
    </main>
  );
};

export default HomePage;