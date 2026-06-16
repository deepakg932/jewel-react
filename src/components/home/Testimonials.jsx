import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const Testimonials = () => {
  const testimonialsRef = useScrollAnimation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, USA",
      rating: 5,
      text: "Absolutely stunning piece! The quality exceeded my expectations. The diamond ring is even more beautiful in person. Customer service was exceptional throughout.",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
      product: "Diamond Solitaire Ring",
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "London, UK",
      rating: 5,
      text: "Bought the pearl necklace for my wife's birthday. She was speechless! The packaging was luxurious and delivery was prompt. Highly recommend!",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      product: "Eternal Pearl Necklace",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      location: "Los Angeles, USA",
      rating: 5,
      text: "The emerald bracelet is a work of art. The craftsmanship is impeccable and the stones are so vibrant. Will definitely shop here again.",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      product: "Royal Emerald Bracelet",
    },
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
    ));
  };

  return (
    <div ref={testimonialsRef} className="scroll-animate mb-16 bg-primary/5 py-12 rounded-2xl">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-3">What Our Customers Say</h2>
        <p className="text-muted-foreground">Trusted by thousands of happy customers worldwide</p>
      </div>

      <div className="relative max-w-3xl mx-auto px-4">
        <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-2 rounded-full hover:bg-primary hover:text-white transition">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg p-2 rounded-full hover:bg-primary hover:text-white transition">
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="text-center px-8">
          <Quote className="w-12 h-12 text-accent mx-auto mb-4 opacity-50" />
          <p className="text-lg text-primary italic mb-6">"{testimonials[currentIndex].text}"</p>
          <div className="flex justify-center mb-2">{renderStars(testimonials[currentIndex].rating)}</div>
          <p className="font-semibold text-primary">{testimonials[currentIndex].name}</p>
          <p className="text-sm text-muted-foreground">{testimonials[currentIndex].location}</p>
          <p className="text-xs text-accent mt-2">Verified Purchase - {testimonials[currentIndex].product}</p>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, idx) => (
          <button key={idx} onClick={() => setCurrentIndex(idx)} className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'w-6 bg-accent' : 'bg-gray-300'}`} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials;