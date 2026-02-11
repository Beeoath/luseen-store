import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { CartItem, ViewState } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onNavigate: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cart, onOpenCart, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <nav className="fixed w-full top-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-black/5 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-24">
            
            {/* Left: Menu & Search */}
            <div className="flex items-center gap-6 flex-1">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-brand-black hover:text-maroon-800 transition-colors">
                <Menu size={22} strokeWidth={1} />
              </button>
              <button className="hidden sm:block text-brand-black hover:text-maroon-800 transition-colors">
                <Search size={22} strokeWidth={1} />
              </button>
            </div>

            {/* Center: Logo */}
            <div className="flex-1 flex justify-center">
              <button 
                onClick={() => onNavigate('HOME')} 
                className="text-4xl font-serif tracking-tight text-brand-black hover:text-maroon-800 transition-colors"
              >
                lusèen
              </button>
            </div>

            {/* Right: Cart & Account */}
            <div className="flex items-center justify-end gap-6 flex-1">
              <button className="hidden sm:block text-xs font-medium uppercase tracking-widest hover:text-maroon-800 transition-colors">
                Account
              </button>
              <button onClick={onOpenCart} className="text-brand-black hover:text-maroon-800 transition-colors relative group">
                <div className="flex items-center gap-2">
                  <span className="hidden sm:block text-xs font-medium uppercase tracking-widest group-hover:text-maroon-800">Bag</span>
                  <ShoppingBag size={22} strokeWidth={1} />
                </div>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-maroon-800 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-brand-cream z-40 animate-fade-in flex flex-col justify-center items-center">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 left-6">
             <X size={24} strokeWidth={1} />
          </button>
          <div className="flex flex-col space-y-8 text-center">
            <button onClick={() => { onNavigate('PRODUCTS'); setIsMenuOpen(false); }} className="text-4xl font-serif italic hover:text-maroon-800 transition-colors">Women</button>
            <button onClick={() => { onNavigate('PRODUCTS'); setIsMenuOpen(false); }} className="text-4xl font-serif italic hover:text-maroon-800 transition-colors">Men</button>
            <button onClick={() => { onNavigate('PRODUCTS'); setIsMenuOpen(false); }} className="text-4xl font-serif italic hover:text-maroon-800 transition-colors">Accessories</button>
            <div className="h-px w-12 bg-gray-300 mx-auto my-4"></div>
            <button className="text-sm uppercase tracking-widest hover:text-maroon-800">Journal</button>
            <button className="text-sm uppercase tracking-widest hover:text-maroon-800">About Us</button>
          </div>
        </div>
      )}
    </>
  );
};