import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Upload, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';
import { useDataStore } from '@/store/data';

interface ScanResult {
  category: 'wet' | 'dry' | 'hazardous';
  confidence: number;
  suggestions: string[];
  tokens: number;
}

export function WasteScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user, updateTokens } = useAuthStore();
  const { addGreenToken } = useDataStore();

  // Mock AI classification function
  const classifyWaste = async (imageFile: File): Promise<ScanResult> => {
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
    
    const categories: Array<{ category: 'wet' | 'dry' | 'hazardous', confidence: number, suggestions: string[], tokens: number }> = [
      {
        category: 'wet',
        confidence: 92,
        suggestions: [
          'Put in green bin for composting',
          'Food waste detected - perfect for biogas generation',
          'Keep wet waste separate from dry waste'
        ],
        tokens: 50
      },
      {
        category: 'dry',
        confidence: 88,
        suggestions: [
          'Put in blue bin for recycling',
          'Paper and plastic can be recycled',
          'Remove any wet contamination before disposal'
        ],
        tokens: 40
      },
      {
        category: 'hazardous',
        confidence: 95,
        suggestions: [
          'Take to nearest hazardous waste collection center',
          'Do not mix with regular waste',
          'Handle with care and wear gloves'
        ],
        tokens: 75
      }
    ];

    return categories[Math.floor(Math.random() * categories.length)];
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleScan = async () => {
    if (!selectedFile) return;

    setIsScanning(true);
    setScanResult(null);

    try {
      const result = await classifyWaste(selectedFile);
      setScanResult(result);
      
      // Award tokens to user
      if (user) {
        const newTokens = user.tokens + result.tokens;
        updateTokens(newTokens);
        addGreenToken({
          amount: result.tokens,
          reason: `AI Waste Scan - ${result.category} waste classification`,
          date: new Date(),
          type: 'earned'
        });
      }
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'wet': return 'bg-green-100 text-green-800';
      case 'dry': return 'bg-blue-100 text-blue-800';
      case 'hazardous': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'wet': return '🥬';
      case 'dry': return '♻️';
      case 'hazardous': return '⚠️';
      default: return '🗑️';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">AI Waste Scanner</h1>
        <p className="text-blue-100 mb-4">Scan waste items to get smart segregation tips and earn GreenTokens!</p>
        <div className="flex items-center space-x-4">
          <Badge className="bg-white/20 text-white border-white/30">
            Powered by TensorFlow.js
          </Badge>
          <Badge className="bg-yellow-400/20 text-yellow-200 border-yellow-400/30">
            Earn up to 75 tokens per scan
          </Badge>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Interface */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Camera className="text-blue-500" size={20} />
                <span>Upload & Scan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                {selectedFile ? (
                  <div className="space-y-4">
                    <img 
                      src={URL.createObjectURL(selectedFile)} 
                      alt="Selected waste"
                      className="max-h-48 mx-auto rounded-lg"
                    />
                    <p className="text-sm text-gray-600">{selectedFile.name}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="mx-auto text-gray-400" size={48} />
                    <div>
                      <p className="text-gray-600 mb-2">Upload a photo of your waste</p>
                      <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                    </div>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              <div className="flex space-x-3">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  className="flex-1"
                >
                  <Upload size={18} className="mr-2" />
                  Choose Photo
                </Button>
                <Button
                  onClick={handleScan}
                  disabled={!selectedFile || isScanning}
                  className="flex-1 bg-blue-500 hover:bg-blue-600"
                >
                  {isScanning ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Zap size={18} className="mr-2" />
                    </motion.div>
                  ) : (
                    <Zap size={18} className="mr-2" />
                  )}
                  {isScanning ? 'Analyzing...' : 'Scan Now'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>Scan Results</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {scanResult ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl">{getCategoryIcon(scanResult.category)}</div>
                      <div>
                        <Badge className={getCategoryColor(scanResult.category)}>
                          {scanResult.category.toUpperCase()} WASTE
                        </Badge>
                        <p className="text-sm text-gray-600 mt-1">
                          {scanResult.confidence}% confidence
                        </p>
                      </div>
                    </div>
                    <Badge variant="success" className="flex items-center space-x-1">
                      <Zap size={14} />
                      <span>+{scanResult.tokens}</span>
                    </Badge>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center space-x-2">
                      <AlertCircle size={16} />
                      <span>Disposal Recommendations</span>
                    </h4>
                    <ul className="space-y-2">
                      {scanResult.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm">
                          <span className="text-green-500 mt-1">•</span>
                          <span className="text-gray-700">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    onClick={() => {
                      setScanResult(null);
                      setSelectedFile(null);
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Scan Another Item
                  </Button>
                </motion.div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Camera size={48} className="mx-auto mb-3 opacity-50" />
                  <p>Upload and scan a photo to see results here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Scans */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Scans</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { category: 'wet', item: 'Banana peel', time: '2 hours ago', tokens: 50 },
                { category: 'dry', item: 'Plastic bottle', time: '1 day ago', tokens: 40 },
                { category: 'hazardous', item: 'Battery', time: '3 days ago', tokens: 75 },
              ].map((scan, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{getCategoryIcon(scan.category)}</div>
                    <div>
                      <p className="font-medium text-gray-900">{scan.item}</p>
                      <p className="text-sm text-gray-500">{scan.time}</p>
                    </div>
                  </div>
                  <Badge variant="success" className="flex items-center space-x-1">
                    <Zap size={14} />
                    <span>+{scan.tokens}</span>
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