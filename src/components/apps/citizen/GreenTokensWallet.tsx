import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, Gift, History, Leaf, Star } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';
import { useDataStore } from '@/store/data';
import { formatDate } from '@/lib/utils';

export function GreenTokensWallet() {
  const { user, updateTokens } = useAuthStore();
  const { greenTokens, addGreenToken } = useDataStore();

  if (!user) return null;

  const redeemableItems = [
    { id: '1', name: 'Mysuru Café Voucher', cost: 200, description: '₹50 off at local cafés', icon: '☕' },
    { id: '2', name: 'Mysuru Silk Bag', cost: 500, description: 'Authentic Mysuru silk shopping bag', icon: '👜' },
    { id: '3', name: 'Sandalwood Sapling', cost: 300, description: 'Karnataka sandalwood sapling', icon: '🌱' },
    { id: '4', name: 'KSRTC Bus Pass', cost: 800, description: '20% off monthly KSRTC pass', icon: '🚌' },
    { id: '5', name: 'Movie Ticket', cost: 1000, description: 'Free ticket at Mysuru cinemas', icon: '🎬' },
    { id: '6', name: 'Organic Fertilizer', cost: 400, description: '1kg Mysuru organic compost', icon: '🌾' },
  ];

  const handleRedeem = (item: typeof redeemableItems[0]) => {
    if (user.tokens >= item.cost) {
      const newTokens = user.tokens - item.cost;
      updateTokens(newTokens);
      addGreenToken({
        amount: item.cost,
        reason: `Redeemed: ${item.name}`,
        date: new Date(),
        type: 'redeemed'
      });
      alert(`Successfully redeemed ${item.name}! Check your email for voucher details.`);
    }
  };

  const tokenHistory = [
    { amount: 200, reason: 'Mysuru Palace cleanup participation', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), type: 'earned' as const },
    { amount: 75, reason: 'Proper waste segregation', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), type: 'earned' as const },
    { amount: 500, reason: 'Redeemed: Mysuru Silk Bag', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), type: 'redeemed' as const },
    { amount: 100, reason: 'MCC training module completed', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), type: 'earned' as const },
    ...greenTokens
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">GreenTokens Wallet</h1>
        <p className="text-yellow-100 mb-6">Rewards for your eco-friendly actions</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <Wallet className="text-yellow-200" size={24} />
              <span className="font-semibold">Current Balance</span>
            </div>
            <div className="text-3xl font-bold">{user.tokens}</div>
            <div className="text-yellow-200 text-sm">GreenTokens</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp className="text-green-200" size={24} />
              <span className="font-semibold">This Month</span>
            </div>
            <div className="text-3xl font-bold">485</div>
            <div className="text-green-200 text-sm">Tokens Earned</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <Star className="text-purple-200" size={24} />
              <span className="font-semibold">Rank</span>
            </div>
            <div className="text-3xl font-bold">#{Math.floor(Math.random() * 50) + 1}</div>
            <div className="text-purple-200 text-sm">In Community</div>
          </div>
        </div>
      </motion.div>

      {/* Marketplace */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Gift className="text-purple-500" size={20} />
              <span>Redeem Marketplace</span>
            </CardTitle>
            <CardDescription>Exchange your GreenTokens for exciting rewards</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {redeemableItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="border rounded-xl p-4 hover:shadow-lg transition-all duration-200"
                >
                  <div className="text-center mb-3">
                    <div className="text-4xl mb-2">{item.icon}</div>
                    <h4 className="font-semibold text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <Leaf size={14} />
                      <span>{item.cost}</span>
                    </Badge>
                    <Button
                      onClick={() => handleRedeem(item)}
                      disabled={user.tokens < item.cost}
                      size="sm"
                      className={user.tokens >= item.cost ? 'bg-green-500 hover:bg-green-600' : ''}
                    >
                      {user.tokens >= item.cost ? 'Redeem' : 'Not Enough'}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Transaction History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <History className="text-blue-500" size={20} />
              <span>Transaction History</span>
            </CardTitle>
            <CardDescription>Your GreenTokens earning and spending history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tokenHistory.slice(0, 10).map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'earned' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {transaction.type === 'earned' ? 
                        <TrendingUp className="text-green-600" size={16} /> : 
                        <Gift className="text-red-600" size={16} />
                      }
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.reason}</p>
                      <p className="text-sm text-gray-500">{formatDate(transaction.date)}</p>
                    </div>
                  </div>
                  <div className={`font-semibold ${
                    transaction.type === 'earned' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'earned' ? '+' : '-'}{transaction.amount}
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