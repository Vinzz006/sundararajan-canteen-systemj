import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Search } from 'lucide-react';

const Menu: React.FC = () => {
  const { menu, addToCart } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(menu.map(item => item.category)))];

  const filteredMenu = menu.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory && item.available;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Canteen Menu</h2>
          <p className="text-gray-500 dark:text-gray-400">What would you like to eat today?</p>
        </div>
        
        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search food..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
              selectedCategory === cat 
                ? 'bg-violet-600 text-white shadow-md' 
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMenu.map(item => (
          <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition border border-gray-100 dark:border-gray-700 flex flex-col">
            <div className="h-40 overflow-hidden relative bg-gray-100 dark:bg-gray-700">
               <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-gray-800 dark:text-white">{item.name}</h3>
                  <span className="text-xs text-violet-600 dark:text-violet-400 font-medium bg-violet-50 dark:bg-violet-900/30 px-2 py-0.5 rounded-md">{item.category}</span>
                </div>
                <span className="font-bold text-gray-900 dark:text-gray-100">₹{item.price.toFixed(2)}</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-1">{item.description}</p>
              
              <button 
                onClick={() => addToCart(item)}
                className="w-full py-2 bg-violet-100 dark:bg-violet-900/30 hover:bg-violet-200 dark:hover:bg-violet-900/50 text-violet-700 dark:text-violet-300 font-medium rounded-xl flex items-center justify-center gap-2 transition active:scale-95"
              >
                <Plus size={18} /> Add to Cart
              </button>
            </div>
          </div>
        ))}

        {filteredMenu.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400">
            No items found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;