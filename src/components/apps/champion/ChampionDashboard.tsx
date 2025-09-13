import React from 'react';
import { motion } from 'framer-motion';
import { Shield, TrendingUp, Users, AlertTriangle, CheckCircle, Eye } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuthStore } from '@/store/auth';

// Simple bar chart component
const SimpleBarChart = ({ data }: { data: any[] }) => (
  <div className="h-64 flex items-end justify-around bg-gray-50 rounded p-4">
    {data.map((item, index) => (
      <div key={index} className="flex flex-col items-center space-y-2">
        <div className="flex space-x-1">
          <div 
            className="bg-green-500 w-4 rounded-t"
            style={{ height: `${item.segregation * 2}px` }}
          />
          <div 
            className="bg-blue-500 w-4 rounded-t"
            style={{ height: `${item.compliance * 2}px` }}
          />
        </div>
        <span className="text-xs">{item.day}</span>
      </div>
    ))}
  </div>
);

export function ChampionDashboard() {
  const { user } = useAuthStore();

  if (!user) return null;

  const wardStats = {
    name: 'Krishnaraja Ward 15',
    population: 25000,
    segregationRate: 78,
    complianceScore: 85,
    activeComplaints: 12,
    resolvedToday: 8,
  };

  const weeklyData = [
    { day: 'Mon', segregation: 75, compliance: 80 },
    { day: 'Tue', segregation: 78, compliance: 82 },
    { day: 'Wed', segregation: 76, compliance: 84 },
    { day: 'Thu', segregation: 80, compliance: 86 },
    { day: 'Fri', segregation: 82, compliance: 88 },
    { day: 'Sat', segregation: 79, compliance: 85 },
    { day: 'Sun', segregation: 81, compliance: 87 },
  ];

  const pendingReports = [
    {
      id: '1',
      citizen: 'Kavya Rao',
      issue: 'Illegal dumping near Kukkarahalli Lake',
      location: 'Kukkarahalli Lake Road',
      time: '2 hours ago',
      severity: 'high',
      image: '📸',
    },
    {
      id: '2',
      citizen: 'Ravi Gowda',
      issue: 'Overflowing community bin',
      location: 'Devaraja Market Street',
      time: '4 hours ago',
      severity: 'medium',
      image: '📸',
    },
    {
      id: '3',
      citizen: 'Lakshmi Devi',
      issue: 'Mixed waste in dry bin',
      location: 'Vijayanagar 2nd Stage',
      time: '6 hours ago',
      severity: 'low',
      image: '📸',
    },
  ];

  const topPerformers = [
    { name: 'Palace Road Residents', score: 95, tokens: 2840 },
    { name: 'Mysuru Green Society', score: 92, tokens: 2650 },
    { name: 'Chamundi Eco Warriors', score: 89, tokens: 2420 },
    { name: 'Clean Mysuru Initiative', score: 87, tokens: 2180 },
    { name: 'Heritage City Guardians', score: 85, tokens: 1950 },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">Ward Monitoring Dashboard</h1>
        <p className="text-purple-100 mb-4">Ward Champion: {user.name} • {wardStats.name}</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-2xl font-bold">{wardStats.segregationRate}%</div>
            <div className="text-purple-200 text-sm">Segregation Rate</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-2xl font-bold">{wardStats.complianceScore}%</div>
            <div className="text-purple-200 text-sm">Compliance Score</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-2xl font-bold">{wardStats.activeComplaints}</div>
            <div className="text-purple-200 text-sm">Active Reports</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-2xl font-bold">{wardStats.population.toLocaleString()}</div>
            <div className="text-purple-200 text-sm">Population</div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Performance */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="text-green-500" size={20} />
                <span>Weekly Performance</span>
              </CardTitle>
              <CardDescription>Segregation and compliance trends</CardDescription>
            </CardHeader>
            <CardContent>
              <SimpleBarChart data={weeklyData} />
              <div className="flex justify-center space-x-6 mt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm">Segregation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm">Compliance</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pending Reports */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="text-orange-500" size={20} />
                <span>Pending Verification</span>
              </CardTitle>
              <CardDescription>Citizen reports awaiting your review</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingReports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-3 hover:bg-gray-50">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{report.issue}</p>
                        <p className="text-sm text-gray-600">Reported by: {report.citizen}</p>
                        <p className="text-sm text-gray-500">{report.location} • {report.time}</p>
                      </div>
                      <Badge variant={
                        report.severity === 'high' ? 'destructive' :
                        report.severity === 'medium' ? 'warning' : 'secondary'
                      }>
                        {report.severity}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-600 flex items-center space-x-1">
                        <span>{report.image}</span>
                        <span>Photo attached</span>
                      </span>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye size={14} className="mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-green-500 hover:bg-green-600">
                          Verify
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Community Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="text-blue-500" size={20} />
              <span>Community Leaderboard</span>
            </CardTitle>
            <CardDescription>Top performing community groups this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPerformers.map((performer, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-white ${
                    index === 0 ? 'bg-yellow-500' :
                    index === 1 ? 'bg-gray-400' :
                    index === 2 ? 'bg-orange-600' : 'bg-blue-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{performer.name}</h4>
                      <Badge variant="secondary" className="flex items-center space-x-1">
                        <Shield size={14} />
                        <span>{performer.tokens}</span>
                      </Badge>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Performance Score</span>
                        <span>{performer.score}%</span>
                      </div>
                      <Progress value={performer.score} className="h-2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks for ward management</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Schedule Cleanup', icon: '🧹', color: 'bg-green-100 text-green-600' },
                { label: 'Send Alerts', icon: '📢', color: 'bg-blue-100 text-blue-600' },
                { label: 'Generate Report', icon: '📊', color: 'bg-purple-100 text-purple-600' },
                { label: 'Contact Admin', icon: '📞', color: 'bg-orange-100 text-orange-600' },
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