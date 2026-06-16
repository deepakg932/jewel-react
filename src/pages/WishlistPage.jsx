import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import InquiryModal from '../components/modals/InquiryModal';

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([
    { id: 1, name: "Eternal Pearl Necklace", subtitle: "PEARL NECKLACE", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=200&h=200&fit=crop", price: 2999, inStock: true },
    { id: 3, name: "Celestial Sapphire", subtitle: "SAPPHIRE EARRINGS", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&h=200&fit=crop", price: 3299, inStock: true },
  ]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const removeFromWishlist = (id) => {
    setWishlistItems(items => items.filter(item => item.id !== id));
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-primary" />
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">My Wishlist</h1>
          <span className="text-muted-foreground">({wishlistItems.length} items)</span>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl">
            <Heart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg mb-4">Your wishlist is empty</p>
            <Link to="/collection/all" className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map(item => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="relative">
                  <Link to={`/product/${item.id}`}>
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                  </Link>
                  <button 
                    onClick={() => removeFromWishlist(item.id)} 
                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-red-500 hover:text-white transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-4">
                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-serif text-lg font-bold text-primary hover:text-accent">{item.name}</h3>
                  </Link>
                  <p className="text-accent font-semibold tracking-wider text-xs mb-2">{item.subtitle}</p>
                  <p className="text-2xl font-bold text-primary mb-3">${item.price.toLocaleString()}</p>
                  <div className="flex gap-2">
                    <Link 
                      to={`/product/${item.id}`} 
                      className="flex-1 bg-primary text-white text-center py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition"
                    >
                      View Details
                    </Link>
                    <button 
                      onClick={() => setSelectedProduct(item)} 
                      className="flex-1 border border-primary text-primary py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <InquiryModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
};

export default WishlistPage;