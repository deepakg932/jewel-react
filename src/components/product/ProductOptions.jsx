import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const ProductOptions = ({ onOptionsChange }) => {
  const [selectedMetal, setSelectedMetal] = useState('yellow-gold');
  const [selectedSize, setSelectedSize] = useState('7');
  const [selectedEngraving, setSelectedEngraving] = useState('');
  const [showEngraving, setShowEngraving] = useState(false);
  const [selectedGiftWrap, setSelectedGiftWrap] = useState(false);

  const metalOptions = [
    { id: 'yellow-gold', name: 'Yellow Gold', price: 0, color: 'bg-yellow-500' },
    { id: 'white-gold', name: 'White Gold', price: 0, color: 'bg-gray-300' },
    { id: 'rose-gold', name: 'Rose Gold', price: 50, color: 'bg-rose-400' },
    { id: 'platinum', name: 'Platinum', price: 200, color: 'bg-gray-400' },
  ];

  const sizeOptions = ['5', '6', '7', '8', '9', '10'];

  const handleOptionChange = (updates) => {
    if (onOptionsChange) {
      onOptionsChange({
        metal: selectedMetal,
        size: selectedSize,
        engraving: selectedEngraving,
        giftWrap: selectedGiftWrap,
        ...updates
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Metal Options */}
      <div>
        <h4 className="font-semibold text-primary mb-3">Select Metal</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {metalOptions.map((metal) => (
            <button
              key={metal.id}
              onClick={() => {
                setSelectedMetal(metal.id);
                handleOptionChange({ metal: metal.id });
              }}
              className={`p-3 border-2 rounded-lg text-center transition-all ${
                selectedMetal === metal.id 
                  ? 'border-accent bg-accent/10' 
                  : 'border-gray-200 hover:border-accent'
              }`}
            >
              <div className={`w-8 h-8 ${metal.color} rounded-full mx-auto mb-2`} />
              <p className="text-sm font-medium text-primary">{metal.name}</p>
              {metal.price > 0 && (
                <p className="text-xs text-muted-foreground">+${metal.price}</p>
              )}
              {selectedMetal === metal.id && (
                <Check className="w-4 h-4 text-accent mx-auto mt-1" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size Options */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-semibold text-primary">Select Size</h4>
          <button className="text-xs text-accent hover:text-primary transition">
            Size Guide →
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map((size) => (
            <button
              key={size}
              onClick={() => {
                setSelectedSize(size);
                handleOptionChange({ size });
              }}
              className={`w-12 h-12 rounded-full border-2 transition-all ${
                selectedSize === size 
                  ? 'border-accent bg-accent/10 text-primary font-semibold' 
                  : 'border-gray-200 hover:border-accent'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Engraving Option */}
      <div>
        <button
          onClick={() => setShowEngraving(!showEngraving)}
          className="flex justify-between items-center w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
        >
          <div>
            <h4 className="font-semibold text-primary">Personalize with Engraving</h4>
            <p className="text-xs text-muted-foreground">Add a special message (+$25)</p>
          </div>
          <ChevronDown className={`w-5 h-5 transition-transform ${showEngraving ? 'rotate-180' : ''}`} />
        </button>
        
        {showEngraving && (
          <div className="mt-3 p-4 border border-gray-200 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Engraving Text (Max 20 characters)
            </label>
            <input
              type="text"
              maxLength={20}
              value={selectedEngraving}
              onChange={(e) => {
                setSelectedEngraving(e.target.value);
                handleOptionChange({ engraving: e.target.value });
              }}
              placeholder="Your special message..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {selectedEngraving.length}/20 characters
            </p>
            <div className="mt-3 p-2 bg-gray-50 rounded text-sm italic text-center">
              Preview: "{selectedEngraving || 'Your message here'}"
            </div>
          </div>
        )}
      </div>

      {/* Gift Wrap Option */}
      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
        <div>
          <h4 className="font-semibold text-primary">Premium Gift Wrapping</h4>
          <p className="text-xs text-muted-foreground">Includes luxury box and ribbon (+$15)</p>
        </div>
        <button
          onClick={() => {
            setSelectedGiftWrap(!selectedGiftWrap);
            handleOptionChange({ giftWrap: !selectedGiftWrap });
          }}
          className={`relative w-12 h-6 rounded-full transition-colors ${
            selectedGiftWrap ? 'bg-accent' : 'bg-gray-300'
          }`}
        >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            selectedGiftWrap ? 'right-1' : 'left-1'
          }`} />
        </button>
      </div>

      {/* Rush Delivery Option */}
      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
        <div>
          <h4 className="font-semibold text-primary">Rush Delivery</h4>
          <p className="text-xs text-muted-foreground">Get it in 2-3 business days (+$30)</p>
        </div>
        <button className="relative w-12 h-6 rounded-full bg-gray-300 transition-colors">
          <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full" />
        </button>
      </div>
    </div>
  );
};

export default ProductOptions;