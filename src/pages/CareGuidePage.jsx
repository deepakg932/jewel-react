import React from 'react';
import { Droplets, Shield, Sparkles, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const CareGuidePage = () => {
  const careTips = [
    { icon: <Droplets className="w-6 h-6" />, title: "Cleaning", steps: ["Mix mild soap with warm water", "Soak for 10-15 minutes", "Gently brush with soft toothbrush", "Rinse and pat dry"] },
    { icon: <Shield className="w-6 h-6" />, title: "Storage", steps: ["Store in original box", "Keep pieces separate", "Use anti-tarnish strips", "Avoid humid areas"] },
    { icon: <Sparkles className="w-6 h-6" />, title: "Maintenance", steps: ["Professional cleaning every 6 months", "Check prongs annually", "Insurance appraisal every 3 years", "Lifetime free inspection"] },
  ];

  const doAndDont = [
    { type: 'do', text: 'Remove jewelry before swimming or showering' },
    { type: 'do', text: 'Put jewelry on after applying lotion/perfume' },
    { type: 'do', text: 'Clean regularly with soft cloth' },
    { type: 'dont', text: 'Expose to chlorine or harsh chemicals' },
    { type: 'dont', text: 'Sleep with jewelry on' },
    { type: 'dont', text: 'Use ultrasonic cleaners for gemstones' },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4 text-center">Jewelry Care Guide</h1>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">Keep your precious pieces sparkling for generations with proper care</p>

        {/* Care Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {careTips.map((tip, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-accent mb-4">{tip.icon}</div>
              <h2 className="font-serif text-xl font-bold text-primary mb-3">{tip.title}</h2>
              <ul className="space-y-2">
                {tip.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Do's & Don'ts */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="font-serif text-2xl font-bold text-primary mb-6">Do's & Don'ts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {doAndDont.map((item, idx) => (
              <div key={idx} className={`flex items-center gap-3 p-3 rounded-lg ${item.type === 'do' ? 'bg-green-50' : 'bg-red-50'}`}>
                {item.type === 'do' ? <CheckCircle className="w-5 h-5 text-green-500" /> : <AlertTriangle className="w-5 h-5 text-red-500" />}
                <span className={item.type === 'do' ? 'text-green-700' : 'text-red-700'}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metal Specific Care */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="font-semibold text-primary mb-3">✨ Gold Jewelry</h3>
            <p className="text-sm text-muted-foreground">Clean with mild soap and warm water. Avoid abrasive cleaners that can scratch the surface.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="font-semibold text-primary mb-3">💎 Diamond Jewelry</h3>
            <p className="text-sm text-muted-foreground">Diamonds attract grease. Clean with ammonia-based solution or professional cleaner.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="font-semibold text-primary mb-3">🌿 Emerald & Gemstones</h3>
            <p className="text-sm text-muted-foreground">Avoid ultrasonic cleaners. Clean with soft cloth and mild soap only.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="font-semibold text-primary mb-3">✨ Pearl Jewelry</h3>
            <p className="text-sm text-muted-foreground">Wipe with soft cloth after wearing. Avoid perfumes and hairspray.</p>
          </div>
        </div>

        {/* Professional Care */}
        <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 text-white text-center">
          <Clock className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <h2 className="font-serif text-2xl font-bold mb-2">Professional Care Service</h2>
          <p className="mb-4">We offer complimentary lifetime cleaning and inspection for all our pieces</p>
          <Link to="/contact" className="inline-block bg-white text-primary px-6 py-2 rounded-full font-semibold hover:bg-accent hover:text-white transition">
            Book an Appointment
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CareGuidePage;