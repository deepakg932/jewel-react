import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, Heart, ArrowLeft, ShoppingBag, Shield, Truck, RotateCcw, Tag } from 'lucide-react';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Eternal Pearl Necklace", subtitle: "PEARL NECKLACE", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=150&h=150&fit=crop", price: 2999, quantity: 1, inStock: true },
    { id: 2, name: "Diamond Solitaire Ring", subtitle: "DIAMOND RING", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=150&h=150&fit=crop", price: 4999, quantity: 1, inStock: true },
  ]);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 50;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax - discount;

  const updateQuantity = (id, quantity) => {
    setCartItems(items => items.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'WELCOME10') {
      setDiscount(subtotal * 0.1);
      setPromoApplied(true);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl">
            <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg mb-4">Your cart is empty</p>
            <Link to="/collection/all" className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="bg-white rounded-2xl p-4 shadow-lg">
                  <div className="flex gap-4">
                    <Link to={`/product/${item.id}`} className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <Link to={`/product/${item.id}`}>
                            <h3 className="font-semibold text-primary hover:text-accent">{item.name}</h3>
                          </Link>
                          <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                          {!item.inStock && <p className="text-xs text-red-500 mt-1">Out of Stock</p>}
                        </div>
                        <p className="font-bold text-primary">${(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 hover:bg-gray-100">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 hover:bg-gray-100">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-600 text-sm flex items-center gap-1">
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
                <h2 className="font-serif text-xl font-bold text-primary mb-4">Order Summary</h2>
                
                <div className="space-y-3 border-b pb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (10%)</span>
                    <span>${tax.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-between text-lg font-bold pt-4">
                  <span>Total</span>
                  <span className="text-primary">${total.toLocaleString()}</span>
                </div>
                
                {/* Promo Code */}
                <div className="mt-4">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Promo code" 
                      value={promoCode} 
                      onChange={(e) => setPromoCode(e.target.value)} 
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" 
                    />
                    <button 
                      onClick={applyPromoCode} 
                      disabled={promoApplied} 
                      className="px-4 py-2 bg-gray-100 text-primary rounded-lg hover:bg-accent hover:text-white transition disabled:opacity-50"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && <p className="text-green-600 text-xs mt-1">Promo code applied! 10% discount</p>}
                  <p className="text-xs text-muted-foreground mt-2">Try "WELCOME10" for 10% off</p>
                </div>
                
                <Link to="/checkout" className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary/90 transition-all duration-300 block text-center mt-6">
                  Proceed to Checkout
                </Link>
                
                <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-4">
                  <div className="flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Secure Checkout
                  </div>
                  <div className="flex items-center gap-1">
                    <Truck className="w-3 h-3" /> Insured Shipping
                  </div>
                  <div className="flex items-center gap-1">
                    <RotateCcw className="w-3 h-3" /> 30-Day Returns
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CartPage;
