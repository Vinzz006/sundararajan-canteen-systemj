import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { analyzeSales } from '../../services/geminiService';
import { Sparkles, DollarSign, ShoppingBag, Clock } from 'lucide-react';
import { OrderStatus } from '../../types';

const Dashboard: React.FC = () => {
  const { orders } = useApp();
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  // --- Metrics ---
  const today = new Date().setHours(0,0,0,0);
  const todaysOrders = orders.filter(o => o.timestamp >= today);
  const totalRevenue = todaysOrders.reduce((acc, o) => acc + o.totalAmount, 0);
  const completedOrders = todaysOrders.filter(o => o.status === OrderStatus.COMPLETED).length;
  const pendingOrders = todaysOrders.filter(o => o.status === OrderStatus.PENDING || o.status === OrderStatus.PREPARING).length;

  // --- Chart Data ---
  const data = todaysOrders.reduce((acc: any[], order) => {
    order.items.forEach(item => {
        const existing = acc.find(x => x.name === item.name);
        if (existing) existing.sales += item.quantity;
        else acc.push({ name: item.name, sales: item.quantity });
    });
    return acc;
  }, []).sort((a, b) => b.sales - a.sales).slice(0, 5); // Top 5

  const handleAIAnalysis = async () => {
    setLoadingInsight(true);
    const result = await analyzeSales(todaysOrders);
    setInsight(result);
    setLoadingInsight(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Canteen Dashboard</h2>
        <button 
            onClick={handleAIAnalysis}
            disabled={loadingInsight || todaysOrders.length === 0}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition disabled:opacity-50"
        >
            <Sparkles size={18} /> 
            {loadingInsight ? 'Analyzing...' : 'Get AI Insights'}
        </button>
      </div>

      {/* AI Insight Box */}
      {insight && (
          <div className="bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 p-6 rounded-xl animate-fade-in transition-colors">
              <h3 className="text-indigo-900 dark:text-indigo-200 font-bold mb-2 flex items-center gap-2">
                  <Sparkles size={16} className="text-indigo-600 dark:text-indigo-400"/> Gemini Analysis
              </h3>
              <div className="prose prose-sm text-indigo-800 dark:text-indigo-300 whitespace-pre-line">
                  {insight}
              </div>
          </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center">
                <DollarSign size={24} />
            </div>
            <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Today's Revenue</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{totalRevenue.toFixed(2)}</p>
            </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center">
                <ShoppingBag size={24} />
            </div>
            <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Completed Orders</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{completedOrders}</p>
            </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full flex items-center justify-center">
                <Clock size={24} />
            </div>
            <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Pending / Prep</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingOrders}</p>
            </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Top Selling Items Today</h3>
        <div className="h-64">
            {data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.3} />
                        <XAxis dataKey="name" tick={{fontSize: 12, fill: '#9ca3af'}} interval={0} />
                        <YAxis allowDecimals={false} tick={{fill: '#9ca3af'}} />
                        <Tooltip 
                          cursor={{fill: 'transparent'}} 
                          contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                        />
                        <Bar dataKey="sales" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={['#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'][index % 5]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                    Not enough data yet.
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;