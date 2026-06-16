import React from 'react';
import { Shield, Truck, RotateCcw, Gift, Medal, Gem, Clock, HeartHandshake } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const Features = () => {
  const featuresRef = useScrollAnimation();

  const features = [
    { icon: <Shield className="w-8 h-8" />, title: "Lifetime Warranty", description: "Guaranteed authenticity & quality" },
    { icon: <Truck className="w-8 h-8" />, title: "Free Worldwide Shipping", description: "On orders over $500" },
    { icon: <RotateCcw className="w-8 h-8" />, title: "30-Day Returns", description: "Hassle-free returns" },
    { icon: <Gift className="w-8 h-8" />, title: "Gift Box Included", description: "Elegant presentation box" },
    { icon: <Medal className="w-8 h-8" />, title: "Certified Gemstones", description: "Lab certified authenticity" },
    { icon: <Gem className="w-8 h-8" />, title: "Ethically Sourced", description: "Responsible practices" },
    { icon: <Clock className="w-8 h-8" />, title: "24/7 Support", description: "Always here to help" },
    { icon: <HeartHandshake className="w-8 h-8" />, title: "Personalized Service", description: "Dedicated consultant" },
  ];

  return (
    <div ref={featuresRef} className="scroll-animate mb-16">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-3">Why Choose Us</h2>
        <p className="text-muted-foreground">Experience the JewelReact difference</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <div key={idx} className="text-center group">
            <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-3">
              {feature.icon}
            </div>
            <h3 className="font-semibold text-primary mb-1">{feature.title}</h3>
            <p className="text-xs text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;