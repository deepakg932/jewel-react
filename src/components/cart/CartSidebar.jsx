import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, ArrowRight, Shield, Truck, RotateCcw } from 'lucide-react';

const CartSidebar = ({ isOpen, onClose }) => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Eternal Pearl Necklace",
      subtitle: "PEARL NECKLACE",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=150&h=150&fit=crop",
      price: 2999,
      quantity: 1,
    },
    {
      id: 2,
      name: "Diamond Solitaire Ring",
      subtitle: "DIAMOND RING",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=150&h=150&fit=crop",
      price: 4999,
      quantity: 1,
    },
  ]);

  const [freeShippingThreshold] = useState(5000);
  const [shippingCost] = useState(0);
  const [giftWrap, setGiftWrap] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const giftWrapCost = giftWrap ? 15 : 0;
  const total = subtotal + shippingCost + giftWrapCost;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const updateQuantity = (id, quantity) => {
    setCartItems(items => items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-xl font-bold text-primary">Your Cart</h2>
            <span className="text-sm text-muted-foreground">({cartItems.length} items)</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {remainingForFreeShipping > 0 && (
          <div className="p-4 bg-accent/10 border-b">
            <div className="flex justify-between text-sm mb-2">
              <span>Add ${remainingForFreeShipping.toLocaleString()} more for FREE Shipping</span>
              <span className="font-semibold">${subtotal.toLocaleString()}</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent rounded-full transition-all duration-500"
                style={{ width: `${(subtotal / freeShippingThreshold) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="p-4 space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-muted-foreground">Your cart is empty</p>
              <Link 
                to="/collection/all" 
                onClick={onClose}
                className="inline-block mt-4 bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/90 transition"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-3 py-3 border-b border-gray-100">
                <Link to={`/product/${item.id}`} className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1">
                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-semibold text-primary hover:text-accent transition">{item.name}</h3>
                  </Link>
                  <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center border border-gray-200 rounded">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">${(item.price * item.quantity).toLocaleString()}</p>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-red-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="sticky bottom-0 bg-white border-t p-4 space-y-4">
            {/* Gift Wrap Option */}
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-primary">Premium Gift Wrapping</p>
                <p className="text-xs text-muted-foreground">Includes luxury box + ribbon</p>
              </div>
              <button
                onClick={() => setGiftWrap(!giftWrap)}
                className={`relative w-12 h-6 rounded-full transition-colors ${giftWrap ? 'bg-accent' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${giftWrap ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Order Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
              </div>
              {giftWrap && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Gift Wrap</span>
                  <span className="font-medium">${giftWrapCost}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span className="text-primary">${total.toLocaleString()}</span>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="flex justify-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1"><Shield className="w-3 h-3" /> Secure Checkout</div>
              <div className="flex items-center gap-1"><Truck className="w-3 h-3" /> Insured Shipping</div>
              <div className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> 30-Day Returns</div>
            </div>

            {/* Checkout Button */}
            <Link 
              to="/checkout" 
              onClick={onClose}
              className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-center text-xs text-muted-foreground">
              Taxes calculated at checkout
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;