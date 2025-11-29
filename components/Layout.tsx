import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Home, ShoppingBag, Clock, User, LogOut, Utensils, LayoutDashboard, ListOrdered, Sun, Moon } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, cart, logout, theme, toggleTheme } = useApp();
  const location = useLocation();

  if (!user) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">{children}</div>;
  }

  const isAdmin = user.role === UserRole.ADMIN;
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Helper to check active path
  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ to, icon: Icon, label, count }: { to: string; icon: any; label: string; count?: number }) => (
    <Link 
      to={to} 
      className={`flex items-center gap-3 p-3 rounded-lg transition ${
        isActive(to) 
          ? 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400' 
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
      }`}
    >
      <Icon size={20} /> 
      <span className="flex-1">{label}</span>
      {count !== undefined && count > 0 && (
        <span className="bg-violet-500 text-white text-xs px-2 py-0.5 rounded-full">{count}</span>
      )}
    </Link>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col md:flex-row transition-colors">
      {/* Desktop Sidebar (Hidden on mobile) */}
      <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-gray-800 shadow-lg h-screen sticky top-0 z-20 border-r dark:border-gray-700 transition-colors">
        <div className="p-6 border-b dark:border-gray-700">
          <h1 className="text-2xl font-bold text-violet-600 dark:text-violet-400 tracking-tight">Sundararajan Canteen</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{isAdmin ? 'Staff Panel' : 'Student App'}</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {isAdmin ? (
            <>
              <NavLink to="/admin/dashboard" icon={LayoutDashboard} label="Dashboard" />
              <NavLink to="/admin/orders" icon={ListOrdered} label="Kitchen Orders" />
              <NavLink to="/admin/menu" icon={Utensils} label="Menu Manager" />
            </>
          ) : (
            <>
              <NavLink to="/" icon={Utensils} label="Menu" />
              <NavLink to="/cart" icon={ShoppingBag} label="Cart" count={cartItemCount} />
              <NavLink to="/orders" icon={Clock} label="My Orders" />
            </>
          )}
        </nav>

        <div className="p-4 border-t dark:border-gray-700 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-400 font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
              </div>
            </div>
            <button 
              onClick={toggleTheme} 
              className="p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 rounded-full transition"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <button onClick={logout} className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition text-sm">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-screen pb-20 md:pb-0 relative">
        {/* Mobile Header */}
        <header className="md:hidden bg-white dark:bg-gray-800 shadow-sm p-4 sticky top-0 z-10 flex justify-between items-center transition-colors">
          <h1 className="text-xl font-bold text-violet-600 dark:text-violet-400">Sundararajan Canteen</h1>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="text-gray-500 dark:text-gray-400 p-2">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={logout} className="text-gray-500 dark:text-gray-400 p-2">
              <LogOut size={20} />
            </button>
          </div>
        </header>
        
        <div className="p-4 md:p-8 max-w-5xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-around py-3 pb-safe z-30 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] transition-colors">
        {isAdmin ? (
          <>
            <Link to="/admin/dashboard" className={`flex flex-col items-center gap-1 ${isActive('/admin/dashboard') ? 'text-violet-600 dark:text-violet-400' : 'text-gray-400'}`}>
              <LayoutDashboard size={24} />
              <span className="text-[10px] font-medium">Dash</span>
            </Link>
            <Link to="/admin/orders" className={`flex flex-col items-center gap-1 ${isActive('/admin/orders') ? 'text-violet-600 dark:text-violet-400' : 'text-gray-400'}`}>
              <ListOrdered size={24} />
              <span className="text-[10px] font-medium">Kitchen</span>
            </Link>
            <Link to="/admin/menu" className={`flex flex-col items-center gap-1 ${isActive('/admin/menu') ? 'text-violet-600 dark:text-violet-400' : 'text-gray-400'}`}>
              <Utensils size={24} />
              <span className="text-[10px] font-medium">Menu</span>
            </Link>
          </>
        ) : (
          <>
            <Link to="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-violet-600 dark:text-violet-400' : 'text-gray-400'}`}>
              <Utensils size={24} />
              <span className="text-[10px] font-medium">Menu</span>
            </Link>
            <Link to="/cart" className={`relative flex flex-col items-center gap-1 ${isActive('/cart') ? 'text-violet-600 dark:text-violet-400' : 'text-gray-400'}`}>
              <div className="relative">
                <ShoppingBag size={24} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">Cart</span>
            </Link>
             <Link to="/orders" className={`flex flex-col items-center gap-1 ${isActive('/orders') ? 'text-violet-600 dark:text-violet-400' : 'text-gray-400'}`}>
              <Clock size={24} />
              <span className="text-[10px] font-medium">Status</span>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};