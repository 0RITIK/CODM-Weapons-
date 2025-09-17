import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ArrowLeft } from 'lucide-react';
import { weaponsData, getCategoryTitle } from '../data/weaponsData';

interface StatsPageProps {
  onBack: () => void;
}

const StatsPage: React.FC<StatsPageProps> = ({ onBack }) => {
  const categories = Object.keys(weaponsData);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const statTypes = [
    { key: 'damage', name: 'Damage', color: '#ef4444' },
    { key: 'fireRate', name: 'Fire Rate', color: '#f97316' },
    { key: 'accuracy', name: 'Accuracy', color: '#eab308' },
    { key: 'range', name: 'Range', color: '#22c55e' },
    { key: 'mobility', name: 'Mobility', color: '#06b6d4' },
    { key: 'control', name: 'Control', color: '#8b5cf6' },
    { key: 'dps', name: 'DPS (Damage Per Second)', color: '#ec4899' },
  ];

  const getChartData = (category: string, statType: string) => {
    return weaponsData[category as keyof typeof weaponsData].map(weapon => ({
      name: weapon.name,
      value: weapon[statType as keyof typeof weapon] as number,
    }));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-black p-6 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex items-center space-x-4">
          <motion.button
            onClick={onBack}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Weapons</span>
          </motion.button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Weapon Statistics
          </h1>
        </div>
      </div>

      {/* Stats Content */}
      <div className="max-w-7xl mx-auto p-6 space-y-12">
        {categories.map((category, categoryIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1 }}
            className="space-y-8"
          >
            <h2 className="text-2xl font-bold text-center mb-8 text-cyan-400">
              {getCategoryTitle(category)}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {statTypes.map((stat, statIndex) => (
                <motion.div
                  key={stat.key}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (categoryIndex * 0.1) + (statIndex * 0.05) }}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
                >
                  <h3 className="text-lg font-semibold mb-4 text-center" style={{ color: stat.color }}>
                    {stat.name}
                  </h3>
                  
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={getChartData(category, stat.key)}
                      margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis 
                        dataKey="name" 
                        stroke="#9ca3af"
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        fontSize={12}
                      />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: '#1f2937',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                      />
                      <Bar 
                        dataKey="value" 
                        fill={stat.color}
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StatsPage;