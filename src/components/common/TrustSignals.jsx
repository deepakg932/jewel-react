import {
  Shield,
  Truck,
  RotateCcw,
  CreditCard,
  Award,
  Clock,
  Headphones,
  Gem,
} from "lucide-react";

const TrustSignals = () => {
  const trustItems = [
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Authenticity Guaranteed",
      description: "Every piece comes with certificate",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Free Worldwide Shipping",
      description: "On orders over $500",
      color: "from-green-500 to-green-600",
    },
    {
      icon: <RotateCcw className="w-10 h-10" />,
      title: "30-Day Easy Returns",
      description: "Hassle-free returns policy",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: <CreditCard className="w-10 h-10" />,
      title: "Secure Payments",
      description: "256-bit SSL encryption",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Lifetime Warranty",
      description: "Against manufacturing defects",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: <Gem className="w-10 h-10" />,
      title: "Certified Gemstones",
      description: "Lab-certified stones",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "24/7 Customer Support",
      description: "Always here to help",
      color: "from-indigo-500 to-indigo-600",
    },
    {
      icon: <Headphones className="w-10 h-10" />,
      title: "Personal Stylist",
      description: "Free consultation",
      color: "from-red-500 to-red-600",
    },
  ];

  return (
    <div className="bg-gradient-to-r from-primary/5 to-primary/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-2">
            Why Shop With Us?
          </h2>
          <p className="text-muted-foreground">
            Experience the JewelReact difference
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item, idx) => (
            <div key={idx} className="text-center group cursor-pointer">
              <div
                className={`w-16 h-16 mx-auto bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                {item.icon}
              </div>
              <h3 className="font-semibold text-primary mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Security Badges */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap justify-center gap-6 items-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196578.png"
              alt="Visa"
              className="h-8"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196561.png"
              alt="Mastercard"
              className="h-8"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196566.png"
              alt="PayPal"
              className="h-8"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196539.png"
              alt="Amex"
              className="h-8"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/5968/5968267.png"
              alt="Apple Pay"
              className="h-8"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/5968/5968313.png"
              alt="Google Pay"
              className="h-8"
            />
          </div>
          <div className="text-center mt-4">
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
              <Shield className="w-3 h-3" />
              PCI DSS Compliant | SSL Secured | Verified by Trustpilot
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;
