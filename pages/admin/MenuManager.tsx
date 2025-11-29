import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { generateMenuDescription } from '../../services/geminiService';
import { MenuItem } from '../../types';
import { Plus, Edit2, Trash2, Sparkles, X } from 'lucide-react';

const MenuManager: React.FC = () => {
  const { menu, addMenuItem, updateMenuItem, deleteMenuItem } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  
  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Fast Food');
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const openModal = (item?: MenuItem) => {
    if (item) {
        setEditingItem(item);
        setName(item.name);
        setPrice(item.price.toString());
        setCategory(item.category);
        setDescription(item.description);
    } else {
        setEditingItem(null);
        setName('');
        setPrice('');
        setCategory('Fast Food');
        setDescription('');
    }
    setIsModalOpen(true);
  };

  const handleGenerateDescription = async () => {
    if (!name) return;
    setIsGenerating(true);
    const desc = await generateMenuDescription(name, category);
    setDescription(desc);
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: MenuItem = {
        id: editingItem ? editingItem.id : Date.now().toString(),
        name,
        price: parseFloat(price),
        category,
        description,
        available: true,
        imageUrl: editingItem ? editingItem.imageUrl : `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=60` // Realistic default food image
    };

    if (editingItem) {
        updateMenuItem(newItem);
    } else {
        addMenuItem(newItem);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Menu Management</h2>
        <button 
            onClick={() => openModal()}
            className="bg-violet-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-violet-700 transition"
        >
            <Plus size={20} /> Add Item
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
        <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700">
                <tr>
                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Item</th>
                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Category</th>
                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Price</th>
                    <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 text-right">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {menu.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 group">
                        <td className="p-4">
                            <div className="flex items-center gap-3">
                                <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-md object-cover bg-gray-200 dark:bg-gray-600" />
                                <div>
                                    <div className="font-medium text-gray-900 dark:text-white">{item.name}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 truncate w-48">{item.description}</div>
                                </div>
                            </div>
                        </td>
                        <td className="p-4 text-sm text-gray-600 dark:text-gray-300">{item.category}</td>
                        <td className="p-4 text-sm font-medium text-gray-900 dark:text-gray-100">₹{item.price.toFixed(2)}</td>
                        <td className="p-4 text-right">
                            <button onClick={() => openModal(item)} className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg mr-2">
                                <Edit2 size={16} />
                            </button>
                            <button onClick={() => deleteMenuItem(item.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                                <Trash2 size={16} />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 relative animate-fade-in transition-colors">
                <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X size={20} />
                </button>
                <h3 className="text-xl font-bold mb-4 dark:text-white">{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                        <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full border dark:border-gray-600 rounded-lg p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 outline-none" placeholder="e.g. Cheese Burger" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price (₹)</label>
                             <input required type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} className="w-full border dark:border-gray-600 rounded-lg p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 outline-none" placeholder="0.00" />
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                             <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border dark:border-gray-600 rounded-lg p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 outline-none">
                                {['Fast Food', 'Healthy', 'Beverages', 'Snacks', 'Dessert'].map(c => <option key={c} value={c}>{c}</option>)}
                             </select>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                            <button 
                                type="button" 
                                onClick={handleGenerateDescription}
                                disabled={!name || isGenerating}
                                className="text-xs text-violet-600 dark:text-violet-400 flex items-center gap-1 hover:underline disabled:opacity-50"
                            >
                                <Sparkles size={12} /> {isGenerating ? 'Generating...' : 'Auto-Generate'}
                            </button>
                        </div>
                        <textarea required value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full border dark:border-gray-600 rounded-lg p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 outline-none resize-none" />
                    </div>

                    <button type="submit" className="w-full bg-violet-600 text-white py-3 rounded-xl font-bold hover:bg-violet-700 transition">
                        {editingItem ? 'Update Item' : 'Create Item'}
                    </button>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default MenuManager;