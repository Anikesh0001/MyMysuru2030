import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Truck, Zap, AlertTriangle, CheckCircle, Activity, MapPin } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

// Simple chart components as placeholders
const SimpleLineChart = ({ data }: { data: any[] }) => (
  <div className="h-64 flex items-end justify-around bg-gray-50 rounded p-4">
    {data.map((item, index) => (
      <div key={index} className="flex flex-col items-center">
        <div 
          className="bg-green-500 w-8 rounded-t"
          style={{ height: `${item.rate * 2}px` }}
        />
        <span className="text-xs mt-2">{item.month}</span>
      </div>
    ))}
  </div>
);

const SimplePieChart = ({ data }: { data: any[] }) => (
  <div className="h-64 flex items-center justify-center">
    <div className="grid grid-cols-2 gap-4">
      {data.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm">{item.name}: {item.value}%</span>
        </div>
      ))}
    </div>
  </div>
);

export function AdminDashboard() {
  const stats = [
    { label: 'Active Citizens', value: '12,543', change: '+5.2%', icon: Users, color: 'text-blue-500' },
    { label: 'Collection Vehicles', value: '45', change: '+2', icon: Truck, color: 'text-green-500' },
    { label: 'Smart Bins', value: '128', change: '+8', icon: Zap, color: 'text-purple-500' },
    { label: 'Waste Processed', value: '245.6T', change: '+12.3%', icon: Activity, color: 'text-orange-500' },
  ];

  const segregationData = [
    { month: 'Jan', rate: 68 },
    { month: 'Feb', rate: 72 },
    { month: 'Mar', rate: 75 },
    { month: 'Apr', rate: 78 },
    { month: 'May', rate: 82 },
    { month: 'Jun', rate: 85 },
  ];

  const wasteComposition = [
    { name: 'Wet Waste', value: 45, color: '#10B981' },
    { name: 'Dry Recyclable', value: 35, color: '#3B82F6' },
    { name: 'Hazardous', value: 8, color: '#EF4444' },
    { name: 'E-Waste', value: 12, color: '#F59E0B' },
  ];

  const wardPerformance = [
    { ward: 'Central Delhi W1', segregation: 88, compliance: 92, population: 25000 },
    { ward: 'South Delhi W5', segregation: 85, compliance: 89, population: 30000 },
    { ward: 'East Delhi W3', segregation: 82, compliance: 85, population: 22000 },
    { ward: 'West Delhi W7', segregation: 79, compliance: 82, population: 28000 },
    { ward: 'North Delhi W2', segregation: 76, compliance: 78, population: 26000 },
    { ward: 'Krishnaraja Ward 15', segregation: 88, compliance: 92, population: 25000 },
    { ward: 'Chamaraja Ward 22', segregation: 85, compliance: 89, population: 30000 },
    { ward: 'Narasimharaja Ward 8', segregation: 82, compliance: 85, population: 22000 },
    { ward: 'Vijayanagar Ward 31', segregation: 79, compliance: 82, population: 28000 },
    { ward: 'Lakshmipuram Ward 12', segregation: 76, compliance: 78, population: 26000 },
  ];

  const recentAlerts = [
    { type: 'overflow', message: 'Smart Bin #45 overflow detected', location: 'Mysuru Palace Gate', time: '5 mins ago', severity: 'high' },
    { type: 'delay', message: 'Collection delayed on Route A-7', location: 'Devaraja Market', time: '15 mins ago', severity: 'medium' },
    { type: 'maintenance', message: 'Vehicle KA-09-1234 maintenance required', location: 'MCC Depot', time: '1 hour ago', severity: 'low' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-blue-100 mb-4">Mysuru City Corporation - Real-time waste management overview</p>
        <div className="flex items-center space-x-6">
          <Badge className="bg-white/20 text-white border-white/30">
            MCC System Status: Operational
          </Badge>
          <Badge className="bg-green-400/20 text-green-200 border-green-400/30">
            85% Segregation Rate
          </Badge>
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
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={stat.color} size={24} />
                    <Badge variant={stat.change.startsWith('+') ? 'success' : 'secondary'}>
                      {stat.change}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Segregation Trends */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Segregation Rate Trends</CardTitle>
              <CardDescription>Monthly segregation compliance across all wards</CardDescription>
            </CardHeader>
            <CardContent>
              <SimpleLineChart data={segregationData} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Waste Composition */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Waste Composition</CardTitle>
              <CardDescription>Current breakdown of waste types</CardDescription>
            </CardHeader>
            <CardContent>
              <SimplePieChart data={wasteComposition} />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Ward Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Ward Performance Ranking</CardTitle>
            <CardDescription>Segregation and compliance scores by ward</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {wardPerformance.map((ward, index) => (
                <div key={ward.ward} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{ward.ward}</h4>
                      <span className="text-sm text-gray-500">{ward.population.toLocaleString()} residents</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Segregation</span>
                          <span>{ward.segregation}%</span>
                        </div>
                        <Progress value={ward.segregation} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Compliance</span>
                          <span>{ward.compliance}%</span>
                        </div>
                        <Progress value={ward.compliance} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="text-orange-500" size={20} />
              <span>Recent Alerts</span>
            </CardTitle>
            <CardDescription>System notifications and alerts requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAlerts.map((alert, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                  <div className={`w-3 h-3 rounded-full ${
                    alert.severity === 'high' ? 'bg-red-500' :
                    alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{alert.message}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <MapPin size={14} />
                      <span>{alert.location}</span>
                      <span>•</span>
                      <span>{alert.time}</span>
                    </div>
                  </div>
                  <Badge variant={
                    alert.severity === 'high' ? 'destructive' :
                    alert.severity === 'medium' ? 'warning' : 'secondary'
                  }>
                    {alert.severity}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}