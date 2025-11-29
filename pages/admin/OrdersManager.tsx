import React from 'react';
import { useApp } from '../../context/AppContext';
import { OrderStatus, Order } from '../../types';
import { Clock, ChefHat, CheckCircle, Trash2 } from 'lucide-react';

const OrdersManager: React.FC = () => {
  const { orders, updateOrderStatus } = useApp();

  // Categorize orders
  const pendingOrders = orders.filter(o => o.status === OrderStatus.PENDING);
  const preparingOrders = orders.filter(o => o.status === OrderStatus.PREPARING);
  const readyOrders = orders.filter(o => o.status === OrderStatus.READY);

  const OrderCard: React.FC<{ order: Order, nextAction: string, onNext: () => void, color: string }> = ({ order, nextAction, onNext, color }) => (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-3 transition-colors">
      <div className="flex justify-between items-start">
        <span className={`text-2xl font-black ${color}`}>#{order.tokenNumber}</span>
        <span className="text-xs text-gray-400">{new Date(order.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
      </div>
      
      <div className="flex-1 space-y-1">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
            <span>{item.quantity}x {item.name}</span>
          </div>
        ))}
      </div>

      <div className="pt-2 mt-2 border-t border-gray-100 dark:border-gray-700 flex gap-2">
         {order.status === OrderStatus.PENDING && (
            <button 
                onClick={() => updateOrderStatus(order.id, OrderStatus.CANCELLED)}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                title="Cancel"
            >
                <Trash2 size={18} />
            </button>
         )}
         <button 
            onClick={onNext}
            className="flex-1 bg-gray-900 dark:bg-gray-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-600 transition"
         >
            {nextAction}
         </button>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
      
      {/* Column 1: Pending */}
      <div className="flex flex-col bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 h-full border dark:border-gray-800 transition-colors">
        <div className="flex items-center gap-2 mb-4 text-yellow-700 dark:text-yellow-500 font-bold uppercase tracking-wider text-sm">
            <Clock size={18} /> Pending ({pendingOrders.length})
        </div>
        <div className="space-y-3 overflow-y-auto pr-2 no-scrollbar flex-1">
            {pendingOrders.map(order => (
                <OrderCard 
                    key={order.id} 
                    order={order} 
                    nextAction="Start Cooking" 
                    onNext={() => updateOrderStatus(order.id, OrderStatus.PREPARING)}
                    color="text-yellow-600 dark:text-yellow-500"
                />
            ))}
            {pendingOrders.length === 0 && <p className="text-gray-400 text-center text-sm mt-10">No pending orders</p>}
        </div>
      </div>

      {/* Column 2: Preparing */}
      <div className="flex flex-col bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 h-full border dark:border-gray-800 transition-colors">
        <div className="flex items-center gap-2 mb-4 text-blue-700 dark:text-blue-500 font-bold uppercase tracking-wider text-sm">
            <ChefHat size={18} /> Preparing ({preparingOrders.length})
        </div>
        <div className="space-y-3 overflow-y-auto pr-2 no-scrollbar flex-1">
            {preparingOrders.map(order => (
                <OrderCard 
                    key={order.id} 
                    order={order} 
                    nextAction="Mark Ready" 
                    onNext={() => updateOrderStatus(order.id, OrderStatus.READY)}
                    color="text-blue-600 dark:text-blue-500"
                />
            ))}
             {preparingOrders.length === 0 && <p className="text-gray-400 text-center text-sm mt-10">Kitchen is clear</p>}
        </div>
      </div>

      {/* Column 3: Ready */}
      <div className="flex flex-col bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 h-full border dark:border-gray-800 transition-colors">
        <div className="flex items-center gap-2 mb-4 text-green-700 dark:text-green-500 font-bold uppercase tracking-wider text-sm">
            <CheckCircle size={18} /> Ready ({readyOrders.length})
        </div>
        <div className="space-y-3 overflow-y-auto pr-2 no-scrollbar flex-1">
            {readyOrders.map(order => (
                <OrderCard 
                    key={order.id} 
                    order={order} 
                    nextAction="Complete" 
                    onNext={() => updateOrderStatus(order.id, OrderStatus.COMPLETED)}
                    color="text-green-600 dark:text-green-500"
                />
            ))}
             {readyOrders.length === 0 && <p className="text-gray-400 text-center text-sm mt-10">Nothing to serve</p>}
        </div>
      </div>

    </div>
  );
};

export default OrdersManager;