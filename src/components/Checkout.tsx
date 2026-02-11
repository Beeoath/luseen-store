import React, { useState } from 'react';
import { PAYMENT_METHODS } from '../constants';
import { CartItem, PaymentMethodType, PaymentOption } from '../types';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

interface CheckoutProps {
  cart: CartItem[];
  onBack: () => void;
  onSuccess: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ cart, onBack, onSuccess }) => {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethodType | null>(null);
  const [step, setStep] = useState<1 | 2>(1); // 1: Info, 2: Payment
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
  });

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handlePayment = () => {
    // Simulate API call
    setTimeout(() => {
      onSuccess();
    }, 1500);
  };

  const isFormValid = formData.name && formData.email && formData.address && formData.city;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button onClick={onBack} className="flex items-center text-sm text-gray-500 hover:text-black mb-8">
        <ArrowLeft size={16} className="mr-2" /> Back to shopping
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Form */}
        <div>
          <h2 className="text-2xl font-serif mb-8">Checkout</h2>
          
          {step === 1 ? (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-sm uppercase tracking-widest text-gray-500 border-b border-gray-200 pb-2">Shipping Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase text-gray-500 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full border-gray-200 border p-3 text-sm focus:outline-none focus:border-maroon-800"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase text-gray-500 mb-1">Email</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full border-gray-200 border p-3 text-sm focus:outline-none focus:border-maroon-800"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase text-gray-500 mb-1">Address</label>
                  <input 
                    type="text" 
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                    className="w-full border-gray-200 border p-3 text-sm focus:outline-none focus:border-maroon-800"
                    placeholder="Street address"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase text-gray-500 mb-1">City</label>
                  <input 
                    type="text" 
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    className="w-full border-gray-200 border p-3 text-sm focus:outline-none focus:border-maroon-800"
                    placeholder="City"
                  />
                </div>
              </div>
              <button 
                disabled={!isFormValid}
                onClick={() => setStep(2)}
                className={`w-full py-4 text-sm uppercase tracking-widest transition-colors ${isFormValid ? 'bg-black text-white hover:bg-maroon-800' : 'bg-gray-200 text-gray-400'}`}
              >
                Continue to Payment
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-sm uppercase tracking-widest text-gray-500 border-b border-gray-200 pb-2">Payment Method</h3>
              
              <div className="space-y-4">
                <p className="text-xs text-gray-400">Bank Transfer</p>
                {PAYMENT_METHODS.filter((p: PaymentOption) => p.type === 'bank').map((method: PaymentOption) => (
                  <div 
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`border p-4 cursor-pointer flex justify-between items-center transition-all ${selectedPayment === method.id ? 'border-maroon-800 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center">
                        {selectedPayment === method.id && <div className="w-2 h-2 rounded-full bg-maroon-800"></div>}
                      </div>
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                    {selectedPayment === method.id && <ShieldCheck size={18} className="text-maroon-800" />}
                  </div>
                ))}
                
                <p className="text-xs text-gray-400 mt-4">E-Wallet</p>
                {PAYMENT_METHODS.filter((p: PaymentOption) => p.type === 'ewallet').map((method: PaymentOption) => (
                  <div 
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`border p-4 cursor-pointer flex justify-between items-center transition-all ${selectedPayment === method.id ? 'border-maroon-800 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center">
                        {selectedPayment === method.id && <div className="w-2 h-2 rounded-full bg-maroon-800"></div>}
                      </div>
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 border border-black py-4 text-sm uppercase tracking-widest hover:bg-gray-50"
                >
                  Back
                </button>
                <button 
                  disabled={!selectedPayment}
                  onClick={handlePayment}
                  className={`flex-1 py-4 text-sm uppercase tracking-widest transition-colors ${selectedPayment ? 'bg-maroon-800 text-white hover:bg-maroon-900' : 'bg-gray-200 text-gray-400'}`}
                >
                  Pay Now
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary */}
        <div className="bg-gray-50 p-8 h-fit">
          <h3 className="text-lg font-serif mb-6">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {cart.map(item => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex justify-between items-start">
                <div className="flex gap-3">
                  <div className="w-12 h-16 bg-gray-200">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">Size: {item.selectedSize}</p>
                    <p className="text-xs text-gray-500">Color: {item.selectedColor}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="text-sm font-medium">IDR {(item.price * item.quantity).toLocaleString('id-ID')}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span>IDR {total.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-lg font-medium pt-4 border-t border-gray-200 mt-4">
              <span>Total</span>
              <span>IDR {total.toLocaleString('id-ID')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};