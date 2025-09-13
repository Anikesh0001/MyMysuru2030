import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth';
import type { User } from '@/types';

const demoUsers: Record<string, User> = {
  'citizen@demo.com': {
    id: '1',
    email: 'citizen@demo.com',
    name: 'Kavya Rao',
    role: 'citizen',
    tokens: 1250,
    level: 3,
    badges: ['Mysuru Eco-Warrior', 'Segregation Champion'],
    trainingCompleted: true,
  },
  'worker@demo.com': {
    id: '2',
    email: 'worker@demo.com',
    name: 'Ravi Gowda',
    role: 'worker',
    tokens: 0,
    level: 1,
    badges: ['Mysuru Clean Keeper'],
    trainingCompleted: true,
  },
  'champion@demo.com': {
    id: '3',
    email: 'champion@demo.com',
    name: 'Lakshmi Devi',
    role: 'champion',
    tokens: 0,
    level: 1,
    badges: ['Ward Champion'],
    trainingCompleted: true,
  },
  'admin@demo.com': {
    id: '4',
    email: 'admin@demo.com',
    name: 'Dr. Suresh Kumar',
    role: 'admin',
    tokens: 0,
    level: 1,
    badges: ['MCC Administrator'],
    trainingCompleted: true,
  },
};

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, language, setLanguage } = useAuthStore();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const user = demoUsers[email];
    if (user && password === 'demo123') {
      login(user);
    } else {
      alert('Invalid credentials. Use demo emails with password: demo123');
    }
  };

  const translations = {
    en: {
      title: 'Welcome to GreenChain Mysuru',
      subtitle: 'Smart Waste Management for Heritage City',
      email: 'Email',
      password: 'Password',
      login: 'Login',
      demoAccounts: 'Demo Accounts',
      citizen: 'Citizen',
      worker: 'Worker', 
      champion: 'Champion',
      admin: 'Admin',
    },
    kn: {
      title: 'ಗ್ರೀನ್‌ಚೈನ್ ಮೈಸೂರಿಗೆ ಸ್ವಾಗತ',
      subtitle: 'ಪರಂಪರೆ ನಗರಕ್ಕೆ ಸ್ಮಾರ್ಟ್ ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆ',
      email: 'ಇಮೇಲ್',
      password: 'ಪಾಸ್‌ವರ್ಡ್',
      login: 'ಲಾಗಿನ್',
      demoAccounts: 'ಡೆಮೋ ಖಾತೆಗಳು',
      citizen: 'ನಾಗರಿಕ',
      worker: 'ಕಾರ್ಯಕರ್ತ',
      champion: 'ಚಾಂಪಿಯನ್',
      admin: 'ನಿರ್ವಾಹಕ',
    },
  };

  const t = translations[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Language Toggle */}
        <div className="flex justify-end mb-4">
          <Button
            onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
            variant="outline"
            size="sm"
            className="flex items-center space-x-2"
          >
            <Globe size={16} />
            <span>{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
          </Button>
        </div>

        <Card className="shadow-2xl border-0">
          <CardHeader className="text-center pb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4"
            >
              <Leaf className="text-white" size={32} />
            </motion.div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              {t.title}
            </CardTitle>
            <CardDescription className="text-gray-600 mt-2">
              {t.subtitle}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder={t.email}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder={t.password}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-green-500 hover:bg-green-600">
                {t.login}
              </Button>
            </form>

            {/* Demo Accounts */}
            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium text-gray-700 mb-3">{t.demoAccounts}:</h4>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>{t.citizen}:</span>
                  <span>citizen@demo.com</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.worker}:</span>
                  <span>worker@demo.com</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.champion}:</span>
                  <span>champion@demo.com</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.admin}:</span>
                  <span>admin@demo.com</span>
                </div>
                <div className="text-center pt-2">
                  <span className="font-medium">Password: demo123</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}