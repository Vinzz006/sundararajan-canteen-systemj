import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, placeOrder } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      await placeOrder();
      navigate('/orders'); // Redirect to orders page to see live token
    } catch (error) {
      console.error(error);
      alert("Failed to place order.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400 dark:text-gray-500">
        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <Trash2 size={32} />
        </div>
        <p className="text-lg font-medium">Your cart is empty</p>
        <button onClick={() => navigate('/')} className="mt-4 text-violet-600 dark:text-violet-400 hover:underline">Browse Menu</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Your Order</h2>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {cart.map(item => (
            <li key={item.id} className="p-4 flex items-center gap-4">
              <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100 dark:bg-gray-700" />
              
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-white">{item.name}</h3>
                <p className="text-violet-600 dark:text-violet-400 font-medium">₹{item.price.toFixed(2)}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg">
                  <button 
                    onClick={() => updateCartQuantity(item.id, -1)}
                    className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-medium text-gray-800 dark:text-gray-200">{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(item.id, 1)}
                    className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
        
        <div className="p-6 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 space-y-4">
            <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
            </div>
             <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
                <span>Tax (5%)</span>
                <span>₹{(total * 0.05).toFixed(2)}</span>
            </div>
             <div className="flex justify-between items-center text-xl font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-700">
                <span>Total</span>
                <span>₹{(total * 1.05).toFixed(2)}</span>
            </div>
            
            <button 
                onClick={handleCheckout}
                disabled={isProcessing}
                className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg shadow-lg transition transform active:scale-[0.98] ${
                    isProcessing ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed text-gray-500 dark:text-gray-400' : 'bg-violet-600 text-white hover:bg-violet-700 dark:hover:bg-violet-600'
                }`}
            >
                {isProcessing ? 'Processing...' : (
                    <>
                        Checkout <ArrowRight size={20} />
                    </>
                )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;