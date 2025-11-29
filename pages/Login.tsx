import React from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Utensils, ChefHat, User, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const { login, theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  const handleLogin = (role: UserRole) => {
    login(role);
    if (role === UserRole.ADMIN) {
      navigate('/admin/dashboard');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-500 to-violet-600 dark:from-gray-900 dark:to-gray-950 flex items-center justify-center p-4 transition-colors duration-500 relative">
      
      {/* Theme Toggle Button */}
      <button 
        onClick={toggleTheme}
        className="absolute top-4 right-4 p-3 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-full text-white shadow-lg transition-all"
        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden transition-colors">
        <div className="p-8 text-center bg-violet-50 dark:bg-gray-900 border-b border-violet-100 dark:border-gray-700">
          <div className="mx-auto w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mb-4 text-violet-600 dark:text-violet-400">
            <Utensils size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Sundararajan Canteen</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Digital Token System</p>
        </div>
        
        <div className="p-8 space-y-4">
          <p className="text-center text-sm font-medium text-gray-400 mb-6 uppercase tracking-wider">Select Access Role</p>
          
          <button 
            onClick={() => handleLogin(UserRole.USER)}
            className="w-full flex items-center gap-4 p-4 border-2 border-gray-100 dark:border-gray-700 rounded-xl hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition group"
          >
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-800/40 transition">
              <User size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-gray-800 dark:text-white">Student / Staff</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Order food & track tokens</p>
            </div>
          </button>

          <button 
            onClick={() => handleLogin(UserRole.ADMIN)}
            className="w-full flex items-center gap-4 p-4 border-2 border-gray-100 dark:border-gray-700 rounded-xl hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition group"
          >
            <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:bg-purple-200 dark:group-hover:bg-purple-800/40 transition">
              <ChefHat size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-gray-800 dark:text-white">Canteen Manager</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Manage orders & menu</p>
            </div>
          </button>

          <div className="pt-6 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Sundararajan Canteen
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;