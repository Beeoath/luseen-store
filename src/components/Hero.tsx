import React from 'react';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="w-full h-screen relative overflow-hidden bg-brand-cream pt-24">
      <div className="h-full w-full relative">
        {/* Main Image */}
        <img 
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Fashion" 
          className="w-full h-full object-cover object-top opacity-95"
        />
        
        {/* Editorial Layout Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <div className="animate-slide-up bg-white/10 backdrop-blur-sm p-12 max-w-3xl border border-white/20">
            <span className="text-white text-xs font-bold tracking-[0.3em] uppercase mb-6 block">
              Spring / Summer 2024
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
              Quiet <i className="font-light">Luxury</i>
            </h1>
            <p className="text-white/90 text-sm md:text-base leading-relaxed mb-10 max-w-md mx-auto font-light tracking-wide">
              Timeless silhouettes meet exceptional craftsmanship. 
              The new collection is an ode to understated elegance.
            </p>
            <button 
              onClick={onShopNow}
              className="bg-white text-brand-black px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-maroon-800 hover:text-white transition-all duration-500"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};