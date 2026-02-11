import React, { useState, useEffect } from 'react';
import { PRODUCTS, getColorHex } from './constants';
import { Product, CartItem, ViewState } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { AIStylist } from './components/AIStylist';
import { ArrowRight, Instagram, Twitter, Check } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('luseen_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Failed to load cart from storage', error);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeColor, setActiveColor] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  useEffect(() => {
    localStorage.setItem('luseen_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id && p.selectedSize === size && p.selectedColor === color);
      if (existing) {
        return prev.map(p => (p.id === product.id && p.selectedSize === size && p.selectedColor === color) 
          ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size, selectedColor: color }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, size: string, color: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id && item.selectedSize === size && item.selectedColor === color) {
          return { ...item, quantity: item.quantity + delta };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleCheckoutSuccess = () => {
    setCart([]);
    setView('SUCCESS');
  };

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveColor(product.colors[0] || ''); // Default to first color
    setView('PRODUCT_DETAIL');
    window.scrollTo(0, 0);
  };

  const filteredProducts = categoryFilter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === categoryFilter);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-cream text-brand-black">
      {view !== 'CHECKOUT' && view !== 'SUCCESS' && (
        <Navbar 
          cart={cart} 
          onOpenCart={() => setIsCartOpen(true)}
          onNavigate={(v: ViewState) => { setView(v); setCategoryFilter('All'); }}
        />
      )}

      <main className="flex-grow">
        {view === 'HOME' && (
          <>
            <Hero onShopNow={() => setView('PRODUCTS')} />
            
            {/* Curated Section */}
            <section className="max-w-[1600px] mx-auto px-6 lg:px-12 py-32">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 animate-fade-in">
                <div>
                  <h2 className="text-4xl font-serif mb-4">Curated Essentials</h2>
                  <p className="text-gray-500 max-w-sm font-light">
                    Hand-picked pieces that define modern elegance.
                  </p>
                </div>
                <button onClick={() => setView('PRODUCTS')} className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-maroon-800 transition-colors mt-8 md:mt-0">
                   View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {PRODUCTS.slice(0, 4).map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onClick={handleOpenProduct}
                  />
                ))}
              </div>
            </section>

            {/* Editorial Banner */}
            <section className="py-24 px-6 bg-white">
               <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-0">
                 <div className="h-[600px] overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" alt="Editorial" className="w-full h-full object-cover" />
                 </div>
                 <div className="flex flex-col justify-center items-center text-center p-12 bg-maroon-800 text-brand-cream">
                    <span className="text-xs font-bold tracking-[0.2em] uppercase mb-6 opacity-70">The Atelier</span>
                    <h3 className="text-5xl font-serif italic mb-8">Craftsmanship</h3>
                    <p className="max-w-md text-sm leading-relaxed mb-12 opacity-80 font-light">
                        Every stitch tells a story. We believe in slow fashion, premium materials, and designs that transcend seasons.
                    </p>
                    <button onClick={() => setView('PRODUCTS')} className="border border-brand-cream px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-brand-cream hover:text-maroon-800 transition-colors">
                        Read Our Story
                    </button>
                 </div>
               </div>
            </section>
          </>
        )}

        {view === 'PRODUCTS' && (
          <div className="pt-32 pb-24 max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-16">
              
              {/* Sidebar Filter */}
              <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-32 h-fit">
                 <h1 className="text-3xl font-serif mb-8">Collection</h1>
                 <div className="h-px w-full bg-gray-200 mb-8"></div>
                 <div className="space-y-6">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400">Category</h3>
                      <ul className="space-y-3">
                        {['All', 'Men', 'Women'].map((cat) => (
                          <li key={cat}>
                            <button 
                              onClick={() => setCategoryFilter(cat as any)}
                              className={`text-sm hover:text-maroon-800 transition-colors ${categoryFilter === cat ? 'text-maroon-800 font-medium italic' : 'text-gray-600'}`}
                            >
                              {cat}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                 </div>
              </aside>

              {/* Product Grid */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 animate-fade-in">
                  {filteredProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onClick={handleOpenProduct}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'PRODUCT_DETAIL' && selectedProduct && (
          <div className="pt-32 pb-24 max-w-[1440px] mx-auto px-6 lg:px-12 animate-fade-in">
            <button onClick={() => setView('PRODUCTS')} className="mb-8 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black">
              &larr; Back to Collection
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="bg-gray-100 aspect-[3/4] relative">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 mb-4">{selectedProduct.category}</span>
                <h1 className="text-4xl md:text-5xl font-serif mb-6">{selectedProduct.name}</h1>
                <p className="text-xl font-medium mb-8">IDR {selectedProduct.price.toLocaleString('id-ID')}</p>
                <p className="text-gray-600 leading-relaxed mb-12 font-light max-w-md">{selectedProduct.description}</p>
                
                <div className="mb-8">
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Color</h3>
                  <div className="flex gap-4">
                    {selectedProduct.colors.map(color => (
                       <button
                        key={color}
                        onClick={() => setActiveColor(color)}
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${activeColor === color ? 'border-maroon-800 ring-2 ring-maroon-800 ring-offset-2' : 'border-gray-200 hover:border-gray-400'}`}
                        style={{ backgroundColor: getColorHex(color) }}
                        title={color}
                       >
                         {activeColor === color && (
                            <Check size={12} className={color.toLowerCase() === 'white' || color.toLowerCase() === 'cream' || color.toLowerCase() === 'beige' ? 'text-black' : 'text-white'} />
                         )}
                       </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Selected: {activeColor}</p>
                </div>

                <div className="mb-12">
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Select Size</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProduct.sizes.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => {
                          if (!activeColor) return;
                          addToCart(selectedProduct, size, activeColor);
                        }}
                        className={`w-12 h-12 border flex items-center justify-center text-sm transition-all ${!activeColor ? 'border-gray-100 text-gray-300 cursor-not-allowed' : 'border-gray-200 hover:border-black hover:bg-black hover:text-white'}`}
                        disabled={!activeColor}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">* Click size to add to bag directly</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'CHECKOUT' && (
          <div className="pt-24">
            <Checkout cart={cart} onBack={() => setView('PRODUCTS')} onSuccess={handleCheckoutSuccess} />
          </div>
        )}

        {view === 'SUCCESS' && (
          <div className="min-h-[80vh] flex flex-col items-center justify-center pt-24 px-6 text-center animate-fade-in">
            <h1 className="text-6xl font-serif italic text-maroon-800 mb-6">Merci.</h1>
            <p className="text-xl mb-8 font-light">Your order has been placed successfully.</p>
            <p className="text-sm text-gray-500 max-w-md mb-12">You will receive a confirmation email shortly with your order details and tracking information.</p>
            <button 
              onClick={() => setView('HOME')}
              className="bg-black text-white px-12 py-4 text-xs font-bold uppercase tracking-widest hover:bg-maroon-800 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      {view !== 'CHECKOUT' && (
        <footer className="bg-white border-t border-gray-100 py-24 px-6">
          <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h2 className="text-2xl font-serif mb-6">lusèen</h2>
              <p className="text-xs text-gray-500 uppercase tracking-widest">© 2024 Lusèen Studio.</p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Shop</h3>
              <ul className="space-y-4 text-sm text-gray-600">
                <li><button className="hover:text-maroon-800">New Arrivals</button></li>
                <li><button className="hover:text-maroon-800">Women</button></li>
                <li><button className="hover:text-maroon-800">Men</button></li>
                <li><button className="hover:text-maroon-800">Accessories</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Client Services</h3>
              <ul className="space-y-4 text-sm text-gray-600">
                <li><button className="hover:text-maroon-800">Shipping & Returns</button></li>
                <li><button className="hover:text-maroon-800">Size Guide</button></li>
                <li><button className="hover:text-maroon-800">FAQ</button></li>
                <li><button className="hover:text-maroon-800">Contact Us</button></li>
              </ul>
            </div>
            <div>
               <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Connect</h3>
               <div className="flex gap-4">
                 <Twitter size={20} className="text-gray-400 hover:text-black cursor-pointer" />
                 <Instagram size={20} className="text-gray-400 hover:text-black cursor-pointer" />
               </div>
            </div>
          </div>
        </footer>
      )}

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => { setIsCartOpen(false); setView('CHECKOUT'); }}
      />
      
      <AIStylist />
    </div>
  );
};

export default App;