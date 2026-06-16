import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const Newsletter = () => {
  const newsletterRef = useScrollAnimation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <div ref={newsletterRef} className="scroll-animate mb-16 bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 text-white">
      <div className="text-center mb-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">Join Our Newsletter</h2>
        <p className="text-white/80">Subscribe to get 10% off your first purchase and exclusive updates</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-3">
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 px-4 py-3 rounded-full text-primary outline-none"
        />
        <button type="submit" className="bg-accent text-primary px-6 py-3 rounded-full font-semibold hover:bg-accent/90 transition flex items-center gap-2">
          Subscribe <Send className="w-4 h-4" />
        </button>
      </form>
      {subscribed && (
        <div className="text-center mt-4 text-accent font-semibold animate-fade-in">
          Thanks for subscribing! Check your email for your discount code.
        </div>
      )}
      <p className="text-center text-white/60 text-xs mt-4">No spam, unsubscribe anytime.</p>
    </div>
  );
};

export default Newsletter;