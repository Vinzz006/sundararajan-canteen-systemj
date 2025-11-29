import { MenuItem, UserRole } from './types';

export const APP_NAME = "Sundararajan Canteen";

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Idly (Set of 2)',
    description: 'Soft, fluffy steamed rice cakes served with fresh coconut chutney and sambar.',
    price: 45.00,
    category: 'Breakfast',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=60',
    available: true,
  },
  {
    id: '2',
    name: 'Veg Biryani',
    description: 'Aromatic basmati rice cooked with fresh mixed vegetables and traditional spices.',
    price: 120.00,
    category: 'Lunch',
    imageUrl: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=60',
    available: true,
  },
  {
    id: '3',
    name: 'Spicy Chicken Burger',
    description: 'Crispy fried chicken breast with spicy mayo and lettuce in a toasted bun.',
    price: 149.00,
    category: 'Fast Food',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=60',
    available: true,
  },
  {
    id: '4',
    name: 'Filter Coffee',
    description: 'Traditional South Indian coffee brewed with fresh milk and froth.',
    price: 25.00,
    category: 'Beverages',
    imageUrl: 'https://images.unsplash.com/photo-1596704060641-56a87c1694d2?w=800&auto=format&fit=crop&q=60',
    available: true,
  },
  {
    id: '5',
    name: 'Samosa (2 pcs)',
    description: 'Crispy pastry filled with spiced potatoes and peas.',
    price: 30.00,
    category: 'Snacks',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=60',
    available: true,
  }
];

export const MOCK_ADMIN_USER = {
  id: 'admin-1',
  name: 'Canteen Staff',
  email: 'staff@canteen.com',
  role: UserRole.ADMIN
};

export const MOCK_STUDENT_USER = {
  id: 'user-1',
  name: 'Vinzz',
  email: 'vinzz@school.edu',
  role: UserRole.USER
};