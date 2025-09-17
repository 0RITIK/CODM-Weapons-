import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WeaponSection from './components/WeaponSection';
import Footer from './components/Footer';
import StatsPage from './components/StatsPage';
import { weaponsData, getCategoryIcon, getCategoryTitle } from './data/weaponsData';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'stats'>('home');
  const categories = Object.keys(weaponsData);

  const handleViewStats = () => {
    setCurrentPage('stats');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  if (currentPage === 'stats') {
    return <StatsPage onBack={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Hero onViewStats={handleViewStats} />
        
        {/* Weapons Sections */}
        <div className="space-y-0">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              className={`${
                index % 2 === 0 ? 'bg-gray-900' : 'bg-black'
              } relative overflow-hidden`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-500/10"></div>
                <motion.div
                  className="absolute inset-0"
                  animate={{ 
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  style={{
                    backgroundImage: `radial-gradient(circle at 25% 25%, #00ffff 2px, transparent 2px),
                                     radial-gradient(circle at 75% 75%, #8b5cf6 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                  }}
                />
              </div>

              <div className="relative z-10">
                <WeaponSection
                  title={getCategoryTitle(category)}
                  weapons={weaponsData[category as keyof typeof weaponsData]}
                  id={category}
                  icon={getCategoryIcon(category)}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.main>

      <Footer />
    </div>
  );
}

export default App;