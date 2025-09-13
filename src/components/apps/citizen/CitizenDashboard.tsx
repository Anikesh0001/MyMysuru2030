import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Zap, TrendingUp, Calendar, MapPin } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAuthStore } from '@/store/auth';

export function CitizenDashboard() {
  const { user } = useAuthStore();

  if (!user) return null;

  const stats = [
    { label: 'GreenTokens Earned', value: user.tokens, icon: Leaf, color: 'text-green-500' },
    { label: 'Level', value: user.level, icon: TrendingUp, color: 'text-blue-500' },
    { label: 'Badges Earned', value: user.badges.length, icon: Award, color: 'text-yellow-500' },
    { label: 'Days Active', value: 45, icon: Calendar, color: 'text-purple-500' },
  ];

  const recentActivities = [
    { action: 'Proper waste segregation', tokens: 50, time: '2 hours ago' },
    { action: 'Completed MCC training module', tokens: 100, time: '1 day ago' },
    { action: 'Reported dumping near Kukkarahalli Lake', tokens: 75, time: '3 days ago' },
    { action: 'Mysuru Palace area cleanup', tokens: 200, time: '1 week ago' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
        <p className="text-green-100 mb-4">You're making Mysuru cleaner and greener 🌱</p>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Zap className="text-yellow-300" size={20} />
            <span className="font-semibold">Level {user.level} Mysuru Eco-Warrior</span>
          </div>
          <div className="flex items-center space-x-2">
            <Leaf className="text-green-200" size={20} />
            <span>{user.tokens} GreenTokens</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <Icon className={stat.color} size={24} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="text-yellow-500" size={20} />
                <span>Your Badges</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {user.badges.map((badge, index) => (
                  <Badge key={index} variant="secondary" className="bg-yellow-100 text-yellow-800">
                    {badge}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress to Next Badge</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Your latest eco-friendly actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                    <Badge variant="success" className="flex items-center space-x-1">
                      <Leaf size={14} />
                      <span>+{activity.tokens}</span>
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>What would you like to do today?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Scan Waste', icon: '📱', color: 'bg-blue-100 text-blue-600' },
                { label: 'Report Issue', icon: '🚨', color: 'bg-red-100 text-red-600' },
                { label: 'View Tokens', icon: '🪙', color: 'bg-yellow-100 text-yellow-600' },
                { label: 'Training', icon: '📚', color: 'bg-green-100 text-green-600' },
              ].map((action, index) => (
                <motion.button
                  key={action.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-xl text-center ${action.color} hover:shadow-md transition-all`}
                >
                  <div className="text-2xl mb-2">{action.icon}</div>
                  <p className="font-medium">{action.label}</p>
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}