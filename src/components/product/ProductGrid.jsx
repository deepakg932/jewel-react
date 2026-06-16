import React, { useState } from 'react';
import ProductCard from './ProductCard';
import QuickViewModal from '../modals/QuickViewModal';
import InquiryModal from '../modals/InquiryModal';

const ProductGrid = ({ 
  products, 
  title, 
  subtitle, 
  columns = 4 
}) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const gridCols = {
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  };

  return (
    <div className="mb-16">
      {(title || subtitle) && (
        <div className="text-center mb-8">
          {title && (
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-muted-foreground text-sm sm:text-base">{subtitle}</p>
          )}
        </div>
      )}
      
      <div className={`grid ${gridCols[columns]} gap-6`}>
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onView={setQuickViewProduct} 
            onEnquire={setSelectedProduct} 
          />
        ))}
      </div>
      
      <QuickViewModal 
        product={quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
        onEnquire={setSelectedProduct} 
      />
      <InquiryModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
};

export default ProductGrid;