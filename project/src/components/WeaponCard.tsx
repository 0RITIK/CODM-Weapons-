import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Zap, Target, Shield, Crosshair, Activity } from 'lucide-react';

interface Weapon {
  name: string;
  category: string;
  damage: number;
  fireRate: number;
  accuracy: number;
  range: number;
  mobility: number;
  control: number;
  dps?: number;
  image: string;
}

interface WeaponCardProps {
  weapon: Weapon;
  index: number;
}

const WeaponCard: React.FC<WeaponCardProps> = ({ weapon, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const getStatColor = (value: number) => {
    if (value >= 70) return 'text-green-400';
    if (value >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getStatIcon = (statName: string) => {
    const icons = {
      damage: <Zap className="w-4 h-4" />,
      fireRate: <Activity className="w-4 h-4" />,
      accuracy: <Target className="w-4 h-4" />,
      range: <Crosshair className="w-4 h-4" />,
      mobility: <Activity className="w-4 h-4" />,
      control: <Shield className="w-4 h-4" />
    };
    return icons[statName as keyof typeof icons];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative"
    >
      <motion.div
        className={`relative bg-gray-800 rounded-xl border border-gray-700 overflow-hidden transition-all duration-300 ${isHovered ? 'border-cyan-400 shadow-lg shadow-cyan-400/30' : ''
          }`}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.02 }}
        layout
      >
        {/* Glow Effect */}
        {isHovered && (
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-xl blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}

        {/* Card Content */}
        <div className="relative p-6">
          {/* Weapon Image */}
          <div className="relative mb-4 h-32 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-500/10"></div>
            <img
              src={weapon.image}
              alt={weapon.name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              onError={(e) => {
                // Fallback to placeholder if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            {/* Fallback placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center" style={{ display: 'none' }}>
              <span className="text-4xl font-bold text-gray-600">{weapon.name.charAt(0)}</span>
            </div>

            {/* Animated Background Pattern Overlay */}
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundImage: `linear-gradient(45deg, #00ffff 25%, transparent 25%), 
                                 linear-gradient(-45deg, #8b5cf6 25%, transparent 25%)`,
                backgroundSize: '20px 20px'
              }}
            />
          </div>

          {/* Weapon Info */}
          <div className="space-y-3">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{weapon.name}</h3>
              <span className="text-sm text-cyan-400 font-semibold">{weapon.category}</span>
            </div>

            {/* DPS Display */}
            {weapon.dps && (
              <div className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 rounded-lg p-2">
                <span className="text-sm text-gray-300">DPS: </span>
                <span className="text-lg font-bold text-purple-400">{weapon.dps}</span>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center space-x-2">
                <Zap className="w-3 h-3 text-yellow-400" />
                <span className="text-gray-300">DMG:</span>
                <span className={`font-semibold ${getStatColor(weapon.damage)}`}>
                  {weapon.damage}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="w-3 h-3 text-green-400" />
                <span className="text-gray-300">Rate:</span>
                <span className={`font-semibold ${getStatColor(weapon.fireRate)}`}>
                  {weapon.fireRate}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2 pt-2">
              <motion.button
                className="flex-1 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white py-2 px-3 rounded-lg text-sm font-semibold flex items-center justify-center space-x-1"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowDetails(!showDetails)}
              >
                <Eye className="w-4 h-4" />
                <span>View Stats</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Expanded Details */}
        <motion.div
          initial={false}
          animate={{ height: showDetails ? 'auto' : 0 }}
          className="overflow-hidden bg-gray-900/50"
        >
          <div className="p-6 pt-0 space-y-4">
            <div className="h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"></div>

            <h4 className="text-lg font-semibold text-white mb-3">Detailed Stats</h4>

            <div className="space-y-3">
              {[
                { name: 'Damage', value: weapon.damage, key: 'damage' },
                { name: 'Fire Rate', value: weapon.fireRate, key: 'fireRate' },
                { name: 'Accuracy', value: weapon.accuracy, key: 'accuracy' },
                { name: 'Range', value: weapon.range, key: 'range' },
                { name: 'Mobility', value: weapon.mobility, key: 'mobility' },
                { name: 'Control', value: weapon.control, key: 'control' }
              ].map((stat) => (
                <div key={stat.key} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getStatIcon(stat.key)}
                      <span className="text-sm text-gray-300">{stat.name}</span>
                    </div>
                    <span className={`font-semibold ${getStatColor(stat.value)}`}>
                      {stat.value}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      className={`h-2 rounded-full ${stat.value >= 70 ? 'bg-gradient-to-r from-green-400 to-green-500' :
                          stat.value >= 50 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                            'bg-gradient-to-r from-red-400 to-red-500'
                        }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.value}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default WeaponCard;