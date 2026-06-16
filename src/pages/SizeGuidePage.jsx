import React from 'react';
import { Ruler, Download, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';

const SizeGuidePage = () => {
  const ringSizes = [
    { us: '4', uk: 'H', eu: '47', mm: '14.8' }, 
    { us: '5', uk: 'J', eu: '49', mm: '15.7' },
    { us: '6', uk: 'L', eu: '51', mm: '16.5' }, 
    { us: '7', uk: 'N', eu: '54', mm: '17.3' },
    { us: '8', uk: 'P', eu: '56', mm: '18.2' }, 
    { us: '9', uk: 'R', eu: '58', mm: '19.0' },
    { us: '10', uk: 'T', eu: '61', mm: '19.8' }, 
    { us: '11', uk: 'V', eu: '63', mm: '20.6' },
    { us: '12', uk: 'X', eu: '66', mm: '21.4' }
  ];

  const necklaceLengths = [
    { length: '14"', style: 'Choker', description: 'Sits high on the neck' },
    { length: '16"', style: 'Collar', description: 'Classic length, sits at collarbone' },
    { length: '18"', style: 'Princess', description: 'Most popular, sits below collarbone' },
    { length: '20"', style: 'Matinee', description: 'Sits above bust line' },
    { length: '24"', style: 'Opera', description: 'Sits at bust line' },
  ];

  const braceletSizes = [
    { size: '6"', wrist: '5.5" - 6"', fit: 'Snug fit' },
    { size: '7"', wrist: '6.5" - 7"', fit: 'Comfort fit' },
    { size: '8"', wrist: '7.5" - 8"', fit: 'Loose fit' },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4 text-center">Size Guide</h1>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">Find your perfect fit with our comprehensive sizing guide</p>

        {/* Ring Size Chart */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Ruler className="w-8 h-8 text-accent" />
            <h2 className="font-serif text-2xl font-bold text-primary">Ring Size Chart</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">US Size</th>
                  <th className="text-left py-3">UK Size</th>
                  <th className="text-left py-3">EU Size</th>
                  <th className="text-left py-3">Diameter (mm)</th>
                </tr>
              </thead>
              <tbody>
                {ringSizes.map(size => (
                  <tr key={size.us} className="border-b">
                    <td className="py-3 font-medium">{size.us}</td>
                    <td className="py-3">{size.uk}</td>
                    <td className="py-3">{size.eu}</td>
                    <td className="py-3">{size.mm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex gap-3 justify-center">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-primary">
              <Download className="w-4 h-4" /> Download Printable Sizer
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-primary">
              <Printer className="w-4 h-4" /> Print Guide
            </button>
          </div>
        </div>

        {/* How to Measure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="font-serif text-2xl font-bold text-primary mb-4">How to Measure Your Ring Size</h2>
            <ol className="space-y-3">
              <li><span className="font-semibold">Step 1:</span> Wrap a strip of paper around your finger</li>
              <li><span className="font-semibold">Step 2:</span> Mark where the paper overlaps</li>
              <li><span className="font-semibold">Step 3:</span> Measure the length in millimeters</li>
              <li><span className="font-semibold">Step 4:</span> Use the chart above to find your size</li>
            </ol>
            <div className="mt-4 p-3 bg-accent/10 rounded-lg">
              <p className="text-sm">💡 Pro tip: Measure at the end of the day when fingers are largest</p>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="font-serif text-2xl font-bold text-primary mb-4">Necklace Length Guide</h2>
            <div className="space-y-3">
              {necklaceLengths.map(len => (
                <div key={len.length} className="flex justify-between items-center border-b pb-2">
                  <div>
                    <span className="font-semibold">{len.length}</span>
                    <p className="text-sm text-muted-foreground">{len.style}</p>
                  </div>
                  <p className="text-sm">{len.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bracelet Size Guide */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">Bracelet Size Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {braceletSizes.map(size => (
              <div key={size.size} className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-primary">{size.size}</div>
                <p className="font-medium mt-2">Fits wrist: {size.wrist}</p>
                <p className="text-sm text-muted-foreground">{size.fit}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-3 bg-accent/10 rounded-lg">
            <p className="text-sm">💡 For bangles, measure around the widest part of your hand (thumb joint)</p>
          </div>
        </div>

        <div className="bg-primary/5 rounded-2xl p-6 text-center">
          <p className="text-primary">
            ❓ Still have questions? <Link to="/contact" className="font-semibold underline hover:text-accent">Contact our experts</Link> for personalized assistance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SizeGuidePage;