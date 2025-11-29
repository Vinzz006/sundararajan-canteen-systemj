import React from 'react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';
import { Clock, CheckCircle, ChefHat, XCircle, AlertCircle } from 'lucide-react';

const TrackToken: React.FC = () => {
  const { orders, user } = useApp();

  // Filter orders for the current user
  const myOrders = orders.filter(o => o.userId === user?.id).sort((a, b) => b.timestamp - a.timestamp);

  const getStatusConfig = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING:
        return { color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', icon: <Clock size={16} />, label: 'Pending' };
      case OrderStatus.PREPARING:
        return { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400', icon: <ChefHat size={16} />, label: 'Preparing' };
      case OrderStatus.READY:
        return { color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', icon: <CheckCircle size={16} />, label: 'Ready for Pickup' };
      case OrderStatus.COMPLETED:
        return { color: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400', icon: <CheckCircle size={16} />, label: 'Completed' };
      case OrderStatus.CANCELLED:
        return { color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <XCircle size={16} />, label: 'Cancelled' };
    }
  };

  const activeOrder = myOrders.find(o => [OrderStatus.PENDING, OrderStatus.PREPARING, OrderStatus.READY].includes(o.status));

  return (
    <div className="space-y-8">
      {/* Live Status Board */}
      {activeOrder && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 border-violet-100 dark:border-violet-900 overflow-hidden relative transition-colors">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-400 to-fuchsia-500 animate-pulse" />
          <div className="p-8 text-center space-y-4">
             <div className="inline-block bg-violet-50 dark:bg-violet-900/30 px-4 py-1 rounded-full text-sm font-medium text-violet-600 dark:text-violet-400 uppercase tracking-wide">
                Current Token
             </div>
             <div className="text-6xl font-black text-gray-900 dark:text-white tracking-tighter">
                #{activeOrder.tokenNumber}
             </div>
             <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold ${getStatusConfig(activeOrder.status).color}`}>
                {getStatusConfig(activeOrder.status).icon}
                {getStatusConfig(activeOrder.status).label}
             </div>
             <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">
                {activeOrder.status === OrderStatus.READY 
                    ? "Your order is ready at the counter! Please show this token." 
                    : "Please wait, your food is being prepared."}
             </p>
          </div>
        </div>
      )}

      {/* Order History */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Order History</h3>
        <div className="space-y-4">
            {myOrders.map(order => (
                <div key={order.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center transition-colors">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                             <span className="font-bold text-gray-900 dark:text-white">#{order.tokenNumber}</span>
                             <span className="text-xs text-gray-400">{new Date(order.timestamp).toLocaleDateString()}</span>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                             {order.items.length} items • ₹{order.totalAmount.toFixed(2)}
                        </div>
                         <div className="text-xs text-gray-400 mt-1">
                            {order.items.map(i => i.name).join(', ')}
                         </div>
                    </div>
                    <div className={`px-3 py-1 rounded-md text-xs font-bold ${getStatusConfig(order.status).color}`}>
                        {order.status}
                    </div>
                </div>
            ))}
            
            {myOrders.length === 0 && (
                 <div className="text-center py-8 text-gray-400">
                    <AlertCircle className="mx-auto mb-2" size={24} />
                    <p>No orders yet.</p>
                 </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default TrackToken;