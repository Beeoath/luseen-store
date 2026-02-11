export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'Men' | 'Women';
  image: string;
  description: string;
  isNew?: boolean;
  sizes: string[];
  colors: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type PaymentMethodType = 'MANDIRI' | 'BCA' | 'SEABANK' | 'DANA' | 'OVO' | 'GOPAY';

export interface PaymentOption {
  id: PaymentMethodType;
  name: string;
  type: 'bank' | 'ewallet';
  accountNumber?: string;
}

export type ViewState = 'HOME' | 'PRODUCTS' | 'PRODUCT_DETAIL' | 'CHECKOUT' | 'SUCCESS';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}