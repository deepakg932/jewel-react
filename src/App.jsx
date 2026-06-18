// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./hooks/useCart";
import { WishlistProvider } from "./hooks/useWishlist";
import TopBar from "./components/layout/TopBar";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import WishlistPage from "./pages/WishlistPage";
import SizeGuidePage from "./pages/SizeGuidePage";
import CareGuidePage from "./pages/CareGuidePage";
import AccountPage from "./pages/AccountPage";
import CategoryPage from "./pages/CategoryPage";
import TermsPage from "./pages/TermsPage";
import Collection from "./pages/Collection";
import LatestPage from "./pages/LatestPage";
import TrendingPage from "./pages/TrendingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import InquiryForm from "./pages/InquiryForm"; // ✅ import full-page form

function App() {
  return (
    <Router>
      <CartProvider>
        <WishlistProvider>
          <ScrollToTop />
          <TopBar />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection/:category" element={<CategoryPage />} />
            <Route path="/trending" element={<TrendingPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/enquiry" element={<InquiryForm />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/latest" element={<LatestPage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/register" element={<Register />} />
            <Route path="/term-and-condition" element={<TermsPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/size-guide" element={<SizeGuidePage />} />
            <Route path="/care-guide" element={<CareGuidePage />} />
            <Route path="/account" element={<AccountPage />} />
          </Routes>
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
