import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, MenuItem, Order, OrderStatus, CartItem, UserRole } from '../types';
import { INITIAL_MENU, MOCK_ADMIN_USER, MOCK_STUDENT_USER } from '../constants';

interface AppContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  menu: MenuItem[];
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  orders: Order[];
  placeOrder: () => Promise<string>; // Returns order ID
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // --- State ---
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('canteen_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const stored = localStorage.getItem('canteen_menu');
    return stored ? JSON.parse(stored) : INITIAL_MENU;
  });

  const [cart, setCart] = useState<CartItem[]>([]);

  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem('canteen_orders');
    return stored ? JSON.parse(stored) : [];
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('canteen_theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('canteen_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('canteen_menu', JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem('canteen_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('canteen_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // --- Actions ---

  const login = (role: UserRole) => {
    if (role === UserRole.ADMIN) {
      setUser(MOCK_ADMIN_USER);
    } else {
      setUser(MOCK_STUDENT_USER);
    }
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addMenuItem = (item: MenuItem) => {
    setMenu(prev => [...prev, item]);
  };

  const updateMenuItem = (updatedItem: MenuItem) => {
    setMenu(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
  };

  const deleteMenuItem = (id: string) => {
    setMenu(prev => prev.filter(item => item.id !== id));
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const placeOrder = async (): Promise<string> => {
    if (!user) throw new Error("Must be logged in");
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      tokenNumber: Math.floor(100 + Math.random() * 900), // Random 3 digit token
      userId: user.id,
      items: [...cart],
      totalAmount,
      status: OrderStatus.PENDING,
      timestamp: Date.now(),
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder.id;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      menu, addMenuItem, updateMenuItem, deleteMenuItem,
      cart, addToCart, removeFromCart, clearCart, updateCartQuantity,
      orders, placeOrder, updateOrderStatus,
      theme, toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};