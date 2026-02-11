import { Product, PaymentOption } from './types';

export const getColorHex = (colorName: string): string => {
  const map: Record<string, string> = {
    'White': '#FFFFFF',
    'Black': '#1A1A1A',
    'Midnight Blue': '#191970',
    'Sky Blue': '#87CEEB',
    'Beige': '#F5F5DC',
    'Charcoal': '#36454F',
    'Maroon': '#5D0016',
    'Cream': '#F5F5F0',
    'Grey': '#808080',
    'Silver': '#C0C0C0',
    'Navy': '#000080',
    'Olive': '#556B2F'
  };
  return map[colorName] || '#CCCCCC';
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Classic Oxford Shirt",
    price: 450000,
    category: "Men",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    description: "A timeless classic crafted from premium cotton. Perfect for both formal and casual occasions.",
    isNew: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Sky Blue']
  },
  {
    id: 2,
    name: "Midnight Silk Dress",
    price: 1250000,
    category: "Women",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop",
    description: "Elegant silk dress in deep midnight blue. Features a flattering cut and luxurious texture.",
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Midnight Blue', 'Black']
  },
  {
    id: 3,
    name: "Minimalist Linen Blazer",
    price: 899000,
    category: "Women",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop",
    description: "Lightweight linen blazer in a neutral tone. The perfect layer for a sophisticated summer look.",
    sizes: ['S', 'M', 'L'],
    colors: ['Beige', 'White']
  },
  {
    id: 4,
    name: "Tailored Charcoal Trousers",
    price: 650000,
    category: "Men",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop",
    description: "Expertly tailored trousers featuring a modern slim fit and premium wool blend fabric.",
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Charcoal', 'Black']
  },
  {
    id: 5,
    name: "Maroon Knit Sweater",
    price: 550000,
    category: "Women",
    image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=1000&auto=format&fit=crop",
    description: "Cozy yet chic knit sweater in our signature maroon shade. Soft to the touch and warm.",
    sizes: ['One Size'],
    colors: ['Maroon', 'Cream']
  },
  {
    id: 6,
    name: "Essential White Tee",
    price: 250000,
    category: "Men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
    description: "The ultimate wardrobe staple. heavy-weight cotton jersey with a relaxed fit.",
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Grey']
  },
  {
    id: 7,
    name: "Pleated Midi Skirt",
    price: 720000,
    category: "Women",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1000&auto=format&fit=crop",
    description: "Flowing pleated skirt that adds movement and grace to your silhouette.",
    sizes: ['S', 'M', 'L'],
    colors: ['Cream', 'Black']
  },
  {
    id: 8,
    name: "Noir Leather Jacket",
    price: 2100000,
    category: "Men",
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=1000&auto=format&fit=crop",
    description: "Premium vegan leather jacket with silver hardware detailing. Edgy yet refined.",
    isNew: true,
    sizes: ['M', 'L', 'XL'],
    colors: ['Black']
  }
];

export const PAYMENT_METHODS: PaymentOption[] = [
  { id: 'BCA', name: 'BCA Virtual Account', type: 'bank', accountNumber: '880123456789' },
  { id: 'MANDIRI', name: 'Mandiri Transfer', type: 'bank', accountNumber: '1230009876543' },
  { id: 'SEABANK', name: 'SeaBank', type: 'bank', accountNumber: '901234567890' },
  { id: 'GOPAY', name: 'GoPay', type: 'ewallet' },
  { id: 'OVO', name: 'OVO', type: 'ewallet' },
  { id: 'DANA', name: 'DANA', type: 'ewallet' },
];