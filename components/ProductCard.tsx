import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group cursor-pointer flex flex-col" onClick={() => onClick(product)}>
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
        />
        {product.isNew && (
          <span className="absolute top-4 left-0 bg-white text-brand-black text-[10px] font-bold uppercase tracking-widest px-4 py-2">
            New
          </span>
        )}
      </div>
      
      {/* Minimalist Info */}
      <div className="flex flex-col items-start px-2">
        <h3 className="text-base font-serif text-brand-black tracking-wide group-hover:text-maroon-800 transition-colors duration-300">
          {product.name}
        </h3>
        <div className="flex justify-between w-full items-center mt-1">
           <p className="text-[10px] text-gray-500 uppercase tracking-widest">{product.category}</p>
           <p className="text-sm font-medium text-brand-black">
             IDR {product.price.toLocaleString('id-ID')}
           </p>
        </div>
      </div>
    </div>
  );
};