import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Scan, 
  Wallet, 
  AlertTriangle, 
  BookOpen, 
  Users, 
  Route, 
  Shield, 
  BarChart3, 
  Settings,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const menuItems = {
  citizen: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'scanner', label: 'AI Scanner', icon: Scan },
    { id: 'wallet', label: 'GreenTokens', icon: Wallet },
    { id: 'report', label: 'Report Waste', icon: AlertTriangle },
    { id: 'training', label: 'Training', icon: BookOpen },
  ],
  worker: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'routes', label: 'My Routes', icon: Route },
    { id: 'collections', label: 'Collections', icon: Shield },
    { id: 'profile', label: 'Profile', icon: Users },
  ],
  champion: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'monitoring', label: 'Ward Monitor', icon: BarChart3 },
    { id: 'reports', label: 'Verify Reports', icon: AlertTriangle },
    { id: 'leaderboard', label: 'Leaderboard', icon: Users },
  ],
  admin: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'iot', label: 'Smart Bins', icon: Shield },
    { id: 'vehicles', label: 'Vehicles', icon: Route },
    { id: 'facilities', label: 'Facilities', icon: Settings },
  ],
};

export function Sidebar({ activeView, setActiveView }: SidebarProps) {
  const { user, logout } = useAuthStore();
  
  if (!user) return null;

  const items = menuItems[user.role] || [];

  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 z-30 h-full w-64 bg-white shadow-xl border-r border-gray-200"
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-green-600">GreenChain Mysuru</h2>
          <div className="mt-3 flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="font-medium text-gray-900">{user.name}</p>
              <Badge variant="secondary" className="text-xs">
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </Badge>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-green-50 text-green-600 shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          {user.role === 'citizen' && (
            <div className="mb-4 p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-yellow-800">GreenTokens</span>
                <Badge variant="secondary">{user.tokens}</Badge>
              </div>
            </div>
          )}
          
          <Button
            onClick={logout}
            variant="ghost"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <LogOut size={18} className="mr-3" />
            Logout
          </Button>
        </div>
      </div>
    </motion.div>
  );
}