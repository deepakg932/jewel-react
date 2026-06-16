import React, { useState } from 'react';
import { Phone, Mail, MapPin, Truck, ChevronDown } from 'lucide-react';

const TopBar = () => {
  const [currency, setCurrency] = useState('USD');
  const currencies = ['USD', 'EUR', 'GBP', 'INR'];

  return (
    <div className="bg-primary text-white py-2 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Left Side - Contact Info */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span>+1 234 567 8900</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail className="w-3 h-3" />
              <span>hello@jewelreact.com</span>
            </div>
          </div>

          {/* Center - Free Shipping Banner */}
          <div className="flex items-center gap-2">
            <Truck className="w-3 h-3" />
            <span>Free Worldwide Shipping on Orders $500+</span>
          </div>

          {/* Right Side - Currency Selector */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent border-none text-sm cursor-pointer focus:outline-none"
              >
                {currencies.map((c) => (
                  <option key={c} value={c} className="text-primary">{c}</option>
                ))}
              </select>
            </div>
            <a href="#" className="hover:opacity-80 transition">Track Order</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;