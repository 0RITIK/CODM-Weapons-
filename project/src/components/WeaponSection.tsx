import React from 'react';
import { motion } from 'framer-motion';
import WeaponCard from './WeaponCard';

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
}

interface WeaponSectionProps {
  title: string;
  weapons: Weapon[];
  id: string;
  icon: React.ReactNode;
}

const WeaponSection: React.FC<WeaponSectionProps> = ({ title, weapons, id, icon }) => {
  return (
    <section id={id} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="text-cyan-400 text-3xl">{icon}</div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {title}
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {weapons.map((weapon, index) => (
            <WeaponCard key={weapon.name} weapon={weapon} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeaponSection;