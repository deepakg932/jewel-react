import React from 'react';

const Loader = ({ fullScreen = false, size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  const LoaderContent = () => (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizeClasses[size]} relative`}>
        {/* Outer ring */}
        <div className="absolute inset-0 border-4 border-accent/20 rounded-full" />
        {/* Spinning ring */}
        <div className="absolute inset-0 border-4 border-accent rounded-full animate-spin" style={{ borderTopColor: 'transparent' }} />
        {/* Center gem */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
      <div className="space-y-1 text-center">
        <p className="font-serif text-primary font-semibold">Loading Luxury</p>
        <div className="flex gap-1 justify-center">
          <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
          <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
        <LoaderContent />
      </div>
    );
  }

  return <LoaderContent />;
};

export default Loader;