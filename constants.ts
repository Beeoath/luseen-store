import { Product, PaymentOption } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Classic Oxford Shirt",
    price: 450000,
    category: "Men",
    image: "https://picsum.photos/seed/men1/400/600",
    description: "A timeless classic crafted from premium cotton. Perfect for both formal and casual occasions.",
    isNew: true,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 2,
    name: "Midnight Silk Dress",
    price: 1250000,
    category: "Women",
    image: "https://picsum.photos/seed/women1/400/600",
    description: "Elegant silk dress in deep midnight blue. Features a flattering cut and luxurious texture.",
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 3,
    name: "Minimalist Linen Blazer",
    price: 899000,
    category: "Women",
    image: "https://picsum.photos/seed/women2/400/600",
    description: "Lightweight linen blazer in a neutral tone. The perfect layer for a sophisticated summer look.",
    sizes: ['S', 'M', 'L']
  },
  {
    id: 4,
    name: "Tailored Charcoal Trousers",
    price: 650000,
    category: "Men",
    image: "https://picsum.photos/seed/men2/400/600",
    description: "Expertly tailored trousers featuring a modern slim fit and premium wool blend fabric.",
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: 5,
    name: "Maroon Knit Sweater",
    price: 550000,
    category: "Women",
    image: "https://picsum.photos/seed/women3/400/600",
    description: "Cozy yet chic knit sweater in our signature maroon shade. Soft to the touch and warm.",
    sizes: ['One Size']
  },
  {
    id: 6,
    name: "Essential White Tee",
    price: 250000,
    category: "Men",
    image: "https://picsum.photos/seed/men3/400/600",
    description: "The ultimate wardrobe staple. heavy-weight cotton jersey with a relaxed fit.",
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 7,
    name: "Pleated Midi Skirt",
    price: 720000,
    category: "Women",
    image: "https://picsum.photos/seed/women4/400/600",
    description: "Flowing pleated skirt that adds movement and grace to your silhouette.",
    sizes: ['S', 'M', 'L']
  },
  {
    id: 8,
    name: "Noir Leather Jacket",
    price: 2100000,
    category: "Men",
    image: "https://picsum.photos/seed/men4/400/600",
    description: "Premium vegan leather jacket with silver hardware detailing. Edgy yet refined.",
    isNew: true,
    sizes: ['M', 'L', 'XL']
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