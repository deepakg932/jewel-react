import React from 'react';
import { Trash2, Plus, Minus, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartItem = ({ 
  item, 
  onUpdateQuantity, 
  onRemove, 
  onMoveToWishlist 
}) => {
  const [quantity, setQuantity] = React.useState(item.quantity);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 99) {
      setQuantity(newQuantity);
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 py-6 border-b border-gray-200">
      {/* Product Image */}
      <Link to={`/product/${item.id}`} className="w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
      </Link>

      {/* Product Details */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row justify-between gap-2">
          <div>
            <Link to={`/product/${item.id}`}>
              <h3 className="font-serif text-lg font-bold text-primary hover:text-accent transition">
                {item.name}
              </h3>
            </Link>
            <p className="text-accent font-semibold tracking-wider text-xs">{item.subtitle}</p>
            
            {/* Customizations */}
            {(item.selectedMetal || item.selectedSize || item.engraving) && (
              <div className="mt-2 space-y-1">
                {item.selectedMetal && (
                  <p className="text-xs text-muted-foreground">
                    Metal: <span className="font-medium text-primary">{item.selectedMetal}</span>
                  </p>
                )}
                {item.selectedSize && (
                  <p className="text-xs text-muted-foreground">
                    Size: <span className="font-medium text-primary">{item.selectedSize}</span>
                  </p>
                )}
                {item.engraving && (
                  <p className="text-xs text-muted-foreground">
                    Engraving: <span className="font-medium text-primary italic">"{item.engraving}"</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-xl font-bold text-primary">${(item.price * item.quantity).toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">${item.price.toLocaleString()} each</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          {/* Quantity Selector */}
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button 
              onClick={() => handleQuantityChange(quantity - 1)}
              className="px-3 py-1.5 hover:bg-gray-100 transition"
              disabled={quantity <= 1}
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <button 
              onClick={() => handleQuantityChange(quantity + 1)}
              className="px-3 py-1.5 hover:bg-gray-100 transition"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button 
              onClick={() => onMoveToWishlist(item.id)}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition"
            >
              <Heart className="w-4 h-4" />
              Move to Wishlist
            </button>
            <button 
              onClick={() => onRemove(item.id)}
              className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 transition"
            >
              <Trash2 className="w-4 h-4" />
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;