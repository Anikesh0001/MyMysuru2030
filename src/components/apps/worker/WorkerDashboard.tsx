import React from 'react';
import { motion } from 'framer-motion';
import { Route, Clock, CheckCircle, AlertCircle, Users, MapPin } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuthStore } from '@/store/auth';

export function WorkerDashboard() {
  const { user } = useAuthStore();

  if (!user) return null;

  const todaysRoute = {
    id: 'RT-001',
    name: 'Mysuru Central Route A',
    totalStops: 24,
    completedStops: 16,
    estimatedCompletion: '2:30 PM',
    wasteCollected: 1250, // kg
  };

  const upcomingStops = [
    { id: '1', address: 'Sayyaji Rao Road, Near Palace', type: 'wet', scheduled: '1:30 PM', status: 'pending' },
    { id: '2', address: 'Devaraja Market Complex', type: 'dry', scheduled: '1:45 PM', status: 'pending' },
    { id: '3', address: 'Brindavan Gardens Area', type: 'mixed', scheduled: '2:00 PM', status: 'pending' },
  ];

  const recentCollections = [
    { address: 'Mysuru Railway Station', type: 'mixed', weight: 85, time: '12:45 PM', status: 'completed' },
    { address: 'Lansdowne Building', type: 'dry', weight: 65, time: '12:20 PM', status: 'completed' },
    { address: 'Chamundi Hill Road', type: 'wet', weight: 95, time: '11:55 AM', status: 'completed' },
  ];

  const ppeChecklist = [
    { item: 'Safety Gloves', checked: true },
    { item: 'High-Vis Vest', checked: true },
    { item: 'Safety Boots', checked: true },
    { item: 'Face Mask', checked: false },
    { item: 'First Aid Kit', checked: true },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'wet': return 'bg-green-100 text-green-800';
      case 'dry': return 'bg-blue-100 text-blue-800';
      case 'hazardous': return 'bg-red-100 text-red-800';
      case 'mixed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">Good morning, {user.name}!</h1>
        <p className="text-green-100 mb-4">Ready for another productive day of waste collection</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Route className="text-green-200" size={20} />
              <span className="font-semibold">Today's Route</span>
            </div>
            <div className="text-2xl font-bold">{todaysRoute.name}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="text-blue-200" size={20} />
              <span className="font-semibold">ETA</span>
            </div>
            <div className="text-2xl font-bold">{todaysRoute.estimatedCompletion}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="text-yellow-200" size={20} />
              <span className="font-semibold">Progress</span>
            </div>
            <div className="text-2xl font-bold">{todaysRoute.completedStops}/{todaysRoute.totalStops}</div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Route Progress */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Route className="text-green-500" size={20} />
                <span>Route Progress</span>
              </CardTitle>
              <CardDescription>Track your collection route completion</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Stops Completed</span>
                  <span>{todaysRoute.completedStops} / {todaysRoute.totalStops}</span>
                </div>
                <Progress value={(todaysRoute.completedStops / todaysRoute.totalStops) * 100} className="h-3" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{todaysRoute.wasteCollected}kg</div>
                  <div className="text-sm text-green-700">Waste Collected</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{todaysRoute.totalStops - todaysRoute.completedStops}</div>
                  <div className="text-sm text-blue-700">Stops Remaining</div>
                </div>
              </div>

              <Button className="w-full bg-green-500 hover:bg-green-600">
                <MapPin size={18} className="mr-2" />
                View Route Map
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* PPE Safety Checklist */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="text-orange-500" size={20} />
                <span>Safety Checklist</span>
              </CardTitle>
              <CardDescription>Ensure all PPE is ready before starting</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {ppeChecklist.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">{item.item}</span>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      item.checked ? 'bg-green-500' : 'bg-red-500'
                    }`}>
                      <CheckCircle className="text-white" size={16} />
                    </div>
                  </div>
                ))}
                <div className="pt-2">
                  <Badge variant={ppeChecklist.every(item => item.checked) ? 'success' : 'warning'}>
                    {ppeChecklist.filter(item => item.checked).length} / {ppeChecklist.length} Items Ready
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Upcoming Stops */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Stops</CardTitle>
            <CardDescription>Next scheduled collection points</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingStops.map((stop, index) => (
                <div key={stop.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{stop.address}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Clock size={14} />
                        <span>Scheduled: {stop.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={getTypeColor(stop.type)}>
                      {stop.type.toUpperCase()}
                    </Badge>
                    <Button size="sm" variant="outline">
                      Navigate
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Collections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="text-green-500" size={20} />
              <span>Recent Collections</span>
            </CardTitle>
            <CardDescription>Successfully completed stops today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentCollections.map((collection, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{collection.address}</p>
                    <p className="text-sm text-gray-500">Collected at {collection.time}</p>
                  </div>
                  <div className="text-right">
                    <Badge className={getTypeColor(collection.type)}>
                      {collection.type.toUpperCase()}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">{collection.weight}kg</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}