// src/components/modals/InquiryModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle, User, Mail, Phone, MapPin, MessageCircle, Gem } from 'lucide-react';
import toast from 'react-hot-toast';
import { apiService } from '../../services/api';

const InquiryModal = ({ product, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    message: '',
    product_id: product?.id || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  // Pre-fill message with product details
  useEffect(() => {
    if (product) {
      setFormData(prev => ({
        ...prev,
        product_id: product.id,
        message: prev.message || `I am interested in "${product.name}" (ID: ${product.id}). Please provide more details.`
      }));
    }
  }, [product]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [product]);

  // Handle escape key press
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!product) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await apiService.submitEnquiry(formData);
      console.log('Enquiry response:', response);
      
      toast.success('Enquiry submitted successfully! Our luxury concierge will contact you soon.', {
        icon: '✨',
        duration: 5000,
        style: {
          background: '#FFFFFF',
          color: '#b76e79',
          border: '1px solid #b76e79',
        },
      });
      
      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          mobile: '',
          address: '',
          message: '',
          product_id: ''
        });
      }, 2000);

    } catch (error) {
      console.error('Error submitting enquiry:', error);
      toast.error('Failed to submit enquiry. Please try again.', {
        icon: '❌',
        duration: 4000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-scale-in relative shadow-2xl">
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center z-10">
          <div>
            <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
              <Gem className="w-5 h-5 text-rose-500" />
              Enquire About
            </h3>
            <p className="text-accent text-sm truncate max-w-[200px]">{product.name}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 transition-all group-hover:text-rose-500">
                  <User className="w-4 h-4 inline mr-1" />
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`w-full bg-white border rounded-lg px-4 py-2.5 text-gray-800 transition-all outline-none ${
                    focusedField === 'name' 
                      ? 'border-rose-400 ring-2 ring-rose-100' 
                      : 'border-gray-200 hover:border-rose-300'
                  }`}
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 transition-all group-hover:text-rose-500">
                  <Mail className="w-4 h-4 inline mr-1" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`w-full bg-white border rounded-lg px-4 py-2.5 text-gray-800 transition-all outline-none ${
                    focusedField === 'email' 
                      ? 'border-rose-400 ring-2 ring-rose-100' 
                      : 'border-gray-200 hover:border-rose-300'
                  }`}
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Mobile */}
            <div className="group">
              <label className="block text-sm font-medium text-gray-700 mb-1 transition-all group-hover:text-rose-500">
                <Phone className="w-4 h-4 inline mr-1" />
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                onFocus={() => setFocusedField('mobile')}
                onBlur={() => setFocusedField(null)}
                required
                className={`w-full bg-white border rounded-lg px-4 py-2.5 text-gray-800 transition-all outline-none ${
                  focusedField === 'mobile' 
                    ? 'border-rose-400 ring-2 ring-rose-100' 
                    : 'border-gray-200 hover:border-rose-300'
                }`}
                placeholder="9876543210"
              />
            </div>

            {/* Address */}
            <div className="group">
              <label className="block text-sm font-medium text-gray-700 mb-1 transition-all group-hover:text-rose-500">
                <MapPin className="w-4 h-4 inline mr-1" />
                Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                onFocus={() => setFocusedField('address')}
                onBlur={() => setFocusedField(null)}
                required
                className={`w-full bg-white border rounded-lg px-4 py-2.5 text-gray-800 transition-all outline-none ${
                  focusedField === 'address' 
                    ? 'border-rose-400 ring-2 ring-rose-100' 
                    : 'border-gray-200 hover:border-rose-300'
                }`}
                placeholder="123, Park Street, Mumbai - 400001"
              />
            </div>

            {/* Product – visible name, hidden ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Gem className="w-4 h-4 inline mr-1" />
                Product
              </label>
              <div className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-gray-800">
                <span className="font-medium">{product.name}</span>
                <span className="text-sm text-gray-400 ml-2">(ID: {product.id})</span>
              </div>
              <input type="hidden" name="product_id" value={formData.product_id} />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <MessageCircle className="w-4 h-4 inline mr-1" />
                Your Message / Requirements *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-gray-800 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all resize-none hover:border-rose-300"
                placeholder="Describe your vision, requirements, or any specific questions..."
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="group relative w-full bg-gradient-to-r from-rose-500 to-rose-600 text-white font-semibold tracking-wide py-3 px-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 inline mr-2 transition-transform group-hover:translate-x-1" />
                  Submit Enquiry
                </>
              )}
              <span className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"></span>
            </button>

            <p className="text-xs text-muted-foreground text-center">
              We'll respond within 24 hours. Your information is secure with us.
            </p>
          </form>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h4 className="font-serif text-xl font-bold text-primary mb-2">Inquiry Sent!</h4>
            <p className="text-muted-foreground">
              Thank you for your interest in {product.name}. Our team will contact you shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InquiryModal;