import React, { useState } from 'react';
import { Shield, Gem, Ruler, Droplets, Sparkles, Award, FileText, CheckCircle, Clock, HeartHandshake } from 'lucide-react';

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('details');

  const tabs = [
    { id: 'details', label: 'Product Details' },
    { id: 'care', label: 'Care Instructions' },
    { id: 'certification', label: 'Certification' },
  ];

  const careInstructions = [
    {
      title: "Cleaning",
      icon: <Droplets className="w-5 h-5" />,
      steps: [
        "Mix mild dish soap with warm water",
        "Soak for 10-15 minutes",
        "Gently brush with soft toothbrush",
        "Rinse with clean water",
        "Pat dry with soft cloth"
      ]
    },
    {
      title: "Storage",
      icon: <Shield className="w-5 h-5" />,
      steps: [
        "Store in original jewelry box",
        "Keep pieces separate to avoid scratches",
        "Use anti-tarnish strips",
        "Avoid humid environments",
        "Close clasps to prevent tangling"
      ]
    },
    {
      title: "Maintenance",
      icon: <Sparkles className="w-5 h-5" />,
      steps: [
        "Professional cleaning every 6 months",
        "Check prongs annually",
        "Re-plating for white gold every 1-2 years",
        "Insurance appraisal every 3 years",
        "Lifetime free inspection service"
      ]
    }
  ];

  const certifications = [
    {
      name: "GIA Certification",
      description: "All diamonds above 0.5 carat come with GIA grading report",
      icon: <Award className="w-5 h-5" />
    },
    {
      name: "Hallmark Certification",
      description: "Purity and metal content verified by independent assayer",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      name: "Ethical Sourcing",
      description: "100% conflict-free gemstones from responsible sources",
      icon: <HeartHandshake className="w-5 h-5" />
    },
    {
      name: "Quality Guarantee",
      description: "30-day quality guarantee and lifetime warranty",
      icon: <Shield className="w-5 h-5" />
    }
  ];

  return (
    <div className="mt-8">
      <div className="flex border-b border-gray-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-semibold transition-all duration-300 whitespace-nowrap ${
              activeTab === tab.id 
                ? 'text-accent border-b-2 border-accent' 
                : 'text-muted-foreground hover:text-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6 bg-gray-50 rounded-b-lg">
        {/* Product Details Tab */}
        {activeTab === 'details' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <Shield className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Metal Type</p>
                  <p className="font-semibold text-primary">{product.metal || "18K Gold"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <Gem className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Gemstone</p>
                  <p className="font-semibold text-primary">{product.gemstone || "Diamond"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <Ruler className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Weight</p>
                  <p className="font-semibold text-primary">{product.weight || "3.5g"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <Sparkles className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Clarity</p>
                  <p className="font-semibold text-primary">VS1 - VS2</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <FileText className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">SKU</p>
                  <p className="font-semibold text-primary">{product.sku || "JR-2024-001"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <Clock className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Production Time</p>
                  <p className="font-semibold text-primary">5-7 Business Days</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <h4 className="font-semibold text-primary mb-2">Product Description</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {product.fullDescription || product.description || "This exquisite piece is meticulously handcrafted by our master artisans using only the finest materials. Each detail is carefully considered to create a timeless design that will be cherished for generations."}
              </p>
            </div>
          </div>
        )}

        {/* Care Instructions Tab */}
        {activeTab === 'care' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {careInstructions.map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="text-accent">{item.icon}</div>
                    <h4 className="font-semibold text-primary">{item.title}</h4>
                  </div>
                  <ul className="space-y-2">
                    {item.steps.map((step, stepIdx) => (
                      <li key={stepIdx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle className="w-3 h-3 text-accent mt-0.5 flex-shrink-0" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-accent/10 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-primary mb-1">Professional Care Service</h4>
                  <p className="text-sm text-muted-foreground">We offer complimentary lifetime cleaning and inspection for all our pieces. Visit any of our stores or mail your jewelry to us for professional care.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="text-xs text-muted-foreground">❌ Avoid</p>
                <p className="text-sm font-medium">Chlorine, perfumes, lotions</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="text-xs text-muted-foreground">✅ Safe For</p>
                <p className="text-sm font-medium">Ultrasonic cleaners (except gemstones)</p>
              </div>
            </div>
          </div>
        )}

        {/* Certification Tab */}
        {activeTab === 'certification' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 flex items-start gap-3">
                  <div className="text-accent">{cert.icon}</div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">{cert.name}</h4>
                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary/5 rounded-lg p-4 border border-primary/10">
              <div className="flex items-center gap-3 mb-3">
                <Award className="w-6 h-6 text-accent" />
                <h4 className="font-semibold text-primary">Certificate of Authenticity</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Every purchase comes with a digital Certificate of Authenticity that includes:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <li className="text-sm flex items-center gap-2"><CheckCircle className="w-3 h-3 text-accent" /> Unique serial number</li>
                <li className="text-sm flex items-center gap-2"><CheckCircle className="w-3 h-3 text-accent" /> Metal purity verification</li>
                <li className="text-sm flex items-center gap-2"><CheckCircle className="w-3 h-3 text-accent" /> Gemstone grading report</li>
                <li className="text-sm flex items-center gap-2"><CheckCircle className="w-3 h-3 text-accent" /> Date of purchase</li>
                <li className="text-sm flex items-center gap-2"><CheckCircle className="w-3 h-3 text-accent" /> Warranty registration</li>
                <li className="text-sm flex items-center gap-2"><CheckCircle className="w-3 h-3 text-accent" /> QR code for verification</li>
              </ul>
            </div>

            <div className="text-center">
              <button className="inline-flex items-center gap-2 text-accent hover:text-primary transition font-semibold">
                <FileText className="w-4 h-4" />
                Download Sample Certificate
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;