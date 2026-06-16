import React from 'react';
import { X, Ruler, Download } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const ringSizes = [
    { us: '4', uk: 'H', eu: '47', mm: '14.8' },
    { us: '5', uk: 'J', eu: '49', mm: '15.7' },
    { us: '6', uk: 'L', eu: '51', mm: '16.5' },
    { us: '7', uk: 'N', eu: '54', mm: '17.3' },
    { us: '8', uk: 'P', eu: '56', mm: '18.2' },
    { us: '9', uk: 'R', eu: '58', mm: '19.0' },
    { us: '10', uk: 'T', eu: '61', mm: '19.8' },
    { us: '11', uk: 'V', eu: '63', mm: '20.6' },
    { us: '12', uk: 'X', eu: '66', mm: '21.4' },
  ];

  const measurementTips = [
    "Measure at the end of the day when fingers are largest",
    "Consider the width of the ring - wider bands fit tighter",
    "Measure 3-4 times for accuracy",
    "For knuckles larger than finger base, measure both",
    "Temperature affects finger size - avoid measuring when cold",
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-accent" />
            <h3 className="font-serif text-xl font-bold text-primary">Ring Size Guide</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* How to Measure */}
          <div>
            <h4 className="font-semibold text-primary mb-3">How to Measure Your Ring Size</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold flex-shrink-0">1</div>
                  <div>
                    <p className="font-medium">Wrap & Mark</p>
                    <p className="text-sm text-muted-foreground">Wrap a strip of paper around your finger and mark where it overlaps</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold flex-shrink-0">2</div>
                  <div>
                    <p className="font-medium">Measure Length</p>
                    <p className="text-sm text-muted-foreground">Measure the length from the start to the mark in millimeters</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold flex-shrink-0">3</div>
                  <div>
                    <p className="font-medium">Find Your Size</p>
                    <p className="text-sm text-muted-foreground">Use the chart below to find your corresponding ring size</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <img 
                  src="https://cdn.shopify.com/s/files/1/0587/4646/6488/files/ring-size-chart_480x480.jpg" 
                  alt="Ring size guide diagram"
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Size Chart */}
          <div>
            <h4 className="font-semibold text-primary mb-3">International Ring Size Conversion Chart</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-3">US Size</th>
                    <th className="text-left py-2 px-3">UK Size</th>
                    <th className="text-left py-2 px-3">EU Size</th>
                    <th className="text-left py-2 px-3">Diameter (mm)</th>
                  </tr>
                </thead>
                <tbody>
                  {ringSizes.map((size) => (
                    <tr key={size.us} className="border-b border-gray-100">
                      <td className="py-2 px-3 font-medium">{size.us}</td>
                      <td className="py-2 px-3">{size.uk}</td>
                      <td className="py-2 px-3">{size.eu}</td>
                      <td className="py-2 px-3">{size.mm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tips */}
          <div>
            <h4 className="font-semibold text-primary mb-3">Professional Tips</h4>
            <ul className="space-y-2">
              {measurementTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-accent">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Download Button */}
          <div className="bg-accent/10 rounded-lg p-4 text-center">
            <button className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition">
              <Download className="w-4 h-4" />
              Download Printable Ring Sizer
            </button>
            <p className="text-xs text-muted-foreground mt-2">
              Print at 100% scale for accurate measurement
            </p>
          </div>

          {/* Note */}
          <div className="bg-primary/5 rounded-lg p-3 text-center text-sm text-muted-foreground">
            <p>💡 Not sure about your size? We offer free resizing within 30 days of purchase.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;