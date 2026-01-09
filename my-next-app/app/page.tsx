'use client';

import { useState, useEffect } from 'react';

// Enhanced mock shop data with more details
const shopItems = [
  {
    id: 1,
    name: 'Cyber Sword',
    price: 1500,
    currency: 'gold',
    rarity: 'legendary',
    description: 'A legendary blade infused with electric energy that cuts through reality itself',
    icon: '⚔️',
    category: 'Weapon',
    stats: { attack: 95, durability: 100 }
  },
  {
    id: 2,
    name: 'Neural Implant',
    price: 2500,
    currency: 'gold',
    rarity: 'epic',
    description: 'Enhance your cognitive abilities and unlock hidden potential',
    icon: '🧠',
    category: 'Enhancement',
    stats: { intelligence: 80, processing: 90 }
  },
  {
    id: 3,
    name: 'Plasma Shield',
    price: 800,
    currency: 'gold',
    rarity: 'rare',
    description: 'Advanced defensive technology that deflects energy attacks',
    icon: '🛡️',
    category: 'Defense',
    stats: { defense: 75, energy: 60 }
  },
  {
    id: 4,
    name: 'Holo Armor',
    price: 1200,
    currency: 'gold',
    rarity: 'epic',
    description: 'Lightweight holographic protection with adaptive camouflage',
    icon: '🦾',
    category: 'Armor',
    stats: { defense: 70, stealth: 85 }
  },
  {
    id: 5,
    name: 'Energy Core',
    price: 500,
    currency: 'gold',
    rarity: 'common',
    description: 'Basic power source for equipment and cybernetic enhancements',
    icon: '⚡',
    category: 'Resource',
    stats: { energy: 50, efficiency: 40 }
  },
  {
    id: 6,
    name: 'Quantum Boots',
    price: 900,
    currency: 'gold',
    rarity: 'rare',
    description: 'Phase through obstacles and traverse impossible terrain',
    icon: '👢',
    category: 'Mobility',
    stats: { speed: 80, phasing: 70 }
  },
  {
    id: 7,
    name: 'Cyber Visor',
    price: 600,
    currency: 'gold',
    rarity: 'common',
    description: 'Enhanced visual interface with threat detection systems',
    icon: '🥽',
    category: 'Utility',
    stats: { vision: 60, detection: 55 }
  },
  {
    id: 8,
    name: 'Nano Gloves',
    price: 750,
    currency: 'gold',
    rarity: 'rare',
    description: 'Precision manipulation tools with molecular-level control',
    icon: '🧤',
    category: 'Tool',
    stats: { precision: 85, control: 75 }
  }
];

const playerResources = {
  gold: 5000,
  gems: 150,
  energy: 80
};

export default function Home() {
  const [resources, setResources] = useState(playerResources);
  const [notification, setNotification] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [animatingResource, setAnimatingResource] = useState('');
  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setIsMobile(window.innerWidth < 768);
    
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const categories = ['All', 'Weapon', 'Defense', 'Armor', 'Enhancement', 'Mobility', 'Utility', 'Tool', 'Resource'];

  const filteredItems = selectedCategory === 'All' 
    ? shopItems 
    : shopItems.filter(item => item.category === selectedCategory);

  const getRarityStyles = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'rarity-legendary';
      case 'epic': return 'rarity-epic';
      case 'rare': return 'rarity-rare';
      default: return 'rarity-common';
    }
  };

  const handleBuy = (item: typeof shopItems[0]) => {
    if (resources.gold >= item.price) {
      setResources((prev) => ({
        ...prev,
        gold: prev.gold - item.price
      }));
      setAnimatingResource('gold');
      setNotification(`🎉 Successfully acquired ${item.name}! Welcome to the future, warrior.`);
      setTimeout(() => {
        setNotification('');
        setAnimatingResource('');
      }, 3000);
      console.log(`🛒 PURCHASE COMPLETE: ${item.name} | Price: ${item.price} gold | Remaining: ${resources.gold - item.price} gold`);
    } else {
      setNotification('⚠️ Insufficient gold! Complete more missions to earn currency.');
      setTimeout(() => setNotification(''), 3000);
    }
  };

  return (
    <div className="min-h-screen cyber-void relative">
      {/* Enhanced Animated Background Particles - Only render on client */}
      {isClient && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          {/* Main floating particles */}
          {[...Array(isMobile ? 30 : 50)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className="absolute bg-electric rounded-full opacity-20"
              style={{
                width: `${2 + (i % 3)}px`,
                height: `${2 + (i % 3)}px`,
                left: `${(i * 17 + 23) % 100}%`,
                top: `${(i * 13 + 37) % 100}%`,
                animation: `float ${4 + (i % 4)}s ease-in-out infinite`,
                animationDelay: `${(i % 8) * 0.5}s`
              }}
            />
          ))}
          
          {/* Neon purple particles */}
          {[...Array(isMobile ? 20 : 30)].map((_, i) => (
            <div
              key={`neon-${i}`}
              className="absolute bg-neon rounded-full opacity-15"
              style={{
                width: `${1 + (i % 2)}px`,
                height: `${1 + (i % 2)}px`,
                left: `${(i * 23 + 41) % 100}%`,
                top: `${(i * 19 + 29) % 100}%`,
                animation: `float ${5 + (i % 3)}s ease-in-out infinite reverse`,
                animationDelay: `${(i % 6) * 0.7}s`
              }}
            />
          ))}
          
          {/* Gold accent particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={`gold-${i}`}
              className="absolute bg-gold rounded-full opacity-10"
              style={{
                width: `${3 + (i % 2)}px`,
                height: `${3 + (i % 2)}px`,
                left: `${(i * 31 + 17) % 100}%`,
                top: `${(i * 11 + 53) % 100}%`,
                animation: `float ${6 + (i % 2)}s ease-in-out infinite`,
                animationDelay: `${(i % 4) * 1.2}s`
              }}
            />
          ))}
          
          {/* Large ambient particles */}
          {[...Array(15)].map((_, i) => (
            <div
              key={`ambient-${i}`}
              className="absolute rounded-full opacity-5"
              style={{
                width: `${8 + (i % 4)}px`,
                height: `${8 + (i % 4)}px`,
                background: `radial-gradient(circle, ${
                  i % 3 === 0 ? 'hsl(190, 100%, 50%)' :
                  i % 3 === 1 ? 'hsl(270, 100%, 60%)' :
                  'hsl(45, 100%, 50%)'
                }, transparent)`,
                left: `${(i * 43 + 7) % 100}%`,
                top: `${(i * 37 + 19) % 100}%`,
                animation: `float ${8 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${(i % 5) * 1.5}s`
              }}
            />
          ))}
          
          {/* Tiny sparkle particles */}
          {[...Array(isMobile ? 40 : 80)].map((_, i) => (
            <div
              key={`sparkle-${i}`}
              className="absolute bg-white rounded-full opacity-30"
              style={{
                width: '1px',
                height: '1px',
                left: `${(i * 7 + 13) % 100}%`,
                top: `${(i * 11 + 31) % 100}%`,
                animation: `sparkle ${2 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${(i % 10) * 0.3}s`
              }}
            />
          ))}
          
          {/* Pulsing energy orbs */}
          {[...Array(8)].map((_, i) => (
            <div
              key={`orb-${i}`}
              className="absolute rounded-full opacity-10"
              style={{
                width: `${15 + (i % 5)}px`,
                height: `${15 + (i % 5)}px`,
                background: `radial-gradient(circle, ${
                  i % 3 === 0 ? 'hsl(190, 100%, 50%, 0.6)' :
                  i % 3 === 1 ? 'hsl(270, 100%, 60%, 0.6)' :
                  'hsl(45, 100%, 50%, 0.6)'
                }, transparent 70%)`,
                left: `${(i * 67 + 15) % 100}%`,
                top: `${(i * 41 + 25) % 100}%`,
                animation: `pulse-orb ${6 + (i % 4)}s ease-in-out infinite`,
                animationDelay: `${(i % 3) * 2}s`
              }}
            />
          ))}
          
          {/* Circuit-like connecting lines */}
          {[...Array(6)].map((_, i) => (
            <div
              key={`circuit-${i}`}
              className="absolute opacity-5"
              style={{
                width: `${50 + (i % 3) * 30}px`,
                height: '1px',
                background: `linear-gradient(90deg, transparent, ${
                  i % 2 === 0 ? 'hsl(190, 100%, 50%)' : 'hsl(270, 100%, 60%)'
                }, transparent)`,
                left: `${(i * 83 + 5) % 80}%`,
                top: `${(i * 71 + 20) % 80}%`,
                animation: `circuit-flow ${8 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${i * 1.5}s`,
                transform: `rotate(${(i * 45) % 180}deg)`
              }}
            />
          ))}
          
          {/* Moving streak particles */}
          {[...Array(12)].map((_, i) => (
            <div
              key={`streak-${i}`}
              className="absolute opacity-15"
              style={{
                width: '2px',
                height: `${15 + (i % 3) * 5}px`,
                background: `linear-gradient(to bottom, ${
                  i % 3 === 0 ? 'hsl(190, 100%, 50%)' :
                  i % 3 === 1 ? 'hsl(270, 100%, 60%)' :
                  'hsl(45, 100%, 50%)'
                }, transparent)`,
                left: `${(i * 47 + 11) % 100}%`,
                top: `${(i * 29 + 7) % 100}%`,
                animation: `streak ${8 + (i % 4)}s linear infinite`,
                animationDelay: `${(i % 4) * 2}s`,
                transform: `rotate(${15 + (i % 3) * 10}deg)`
              }}
            />
          ))}
          
          {/* Large background nebula effects */}
          {[...Array(4)].map((_, i) => (
            <div
              key={`nebula-${i}`}
              className="absolute rounded-full opacity-5"
              style={{
                width: `${200 + (i % 2) * 100}px`,
                height: `${200 + (i % 2) * 100}px`,
                background: `radial-gradient(circle, ${
                  i % 2 === 0 ? 'hsl(190, 100%, 50%, 0.3)' : 'hsl(270, 100%, 60%, 0.3)'
                } 0%, transparent 70%)`,
                left: `${(i * 73 + 10) % 70}%`,
                top: `${(i * 61 + 15) % 70}%`,
                animation: `nebula-drift ${20 + (i % 3) * 10}s ease-in-out infinite`,
                animationDelay: `${i * 5}s`,
                filter: 'blur(2px)'
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 p-4 md:p-8">
        {/* Enhanced Header */}
        <header className="mb-12">
          <div className="glass-card rounded-2xl p-8 mb-8 relative overflow-hidden">
            {/* Header Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-electric/10 via-neon/10 to-gold/10 opacity-50" />
            
            <div className="relative z-10">
              <h1 className="text-5xl md:text-7xl font-black text-center mb-4 title-glow">
                CODEDUELZ
              </h1>
              <p className="text-center text-xl md:text-2xl font-bold text-electric mb-8">
                CYBERPUNK ARMORY
              </p>
              
              {/* Enhanced Resource Counters */}
              <div className="flex justify-center gap-4 md:gap-8 flex-wrap">
                <div className={`resource-counter rounded-full px-6 py-4 flex items-center gap-3 ${animatingResource === 'gold' ? 'animate-pulse' : ''}`}>
                  <span className="text-3xl float-animation">💰</span>
                  <div className="text-center">
                    <div className="text-gold font-black text-xl md:text-2xl">
                      {resources.gold.toLocaleString()}
                    </div>
                    <div className="text-xs text-gold/70 uppercase tracking-wider">Gold</div>
                  </div>
                </div>
                
                <div className="resource-counter rounded-full px-6 py-4 flex items-center gap-3">
                  <span className="text-3xl float-animation" style={{ animationDelay: '0.5s' }}>💎</span>
                  <div className="text-center">
                    <div className="text-neon font-black text-xl md:text-2xl">
                      {resources.gems}
                    </div>
                    <div className="text-xs text-neon/70 uppercase tracking-wider">Gems</div>
                  </div>
                </div>
                
                <div className="resource-counter rounded-full px-6 py-4 flex items-center gap-3">
                  <span className="text-3xl float-animation" style={{ animationDelay: '1s' }}>⚡</span>
                  <div className="text-center">
                    <div className="text-electric font-black text-xl md:text-2xl">
                      {resources.energy}
                    </div>
                    <div className="text-xs text-electric/70 uppercase tracking-wider">Energy</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="glass-card rounded-xl p-4 mb-8">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-electric text-black glow-electric'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Toast Notification */}
          {notification && (
            <div className="fixed top-4 right-4 z-50 toast-notification rounded-xl p-6 max-w-sm">
              <p className="text-white font-bold text-sm">{notification}</p>
            </div>
          )}
        </header>

        {/* Enhanced Shop Grid */}
        <main className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`glass-card shop-card rounded-2xl p-6 ${getRarityStyles(item.rarity)}`}
                style={{ animationDelay: `${(index % 8) * 0.1}s` }}
              >
                {/* Rarity Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    item.rarity === 'legendary' ? 'bg-gold text-black' :
                    item.rarity === 'epic' ? 'bg-neon text-black' :
                    item.rarity === 'rare' ? 'bg-electric text-black' :
                    'bg-white/20 text-white'
                  }`}>
                    {item.rarity}
                  </div>
                </div>

                {/* Item Icon with Enhanced Animation */}
                <div className="text-center mb-6 relative">
                  <div className="text-7xl mb-4 float-animation" style={{ animationDelay: `${(index % 4) * 0.2}s` }}>
                    {item.icon}
                  </div>
                  <div className="text-xs text-white/60 uppercase tracking-wider mb-2">
                    {item.category}
                  </div>
                </div>

                {/* Item Details */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-black mb-3 text-white">{item.name}</h3>
                  <p className="text-sm text-white/80 mb-4 leading-relaxed">{item.description}</p>
                  
                  {/* Stats Display */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {Object.entries(item.stats).map(([stat, value]) => (
                      <div key={stat} className="bg-white/10 rounded-lg p-2">
                        <div className="text-xs text-white/60 uppercase">{stat}</div>
                        <div className="text-sm font-bold text-white">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price and Buy Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3 p-3 bg-black/30 rounded-xl">
                    <span className="text-3xl">💰</span>
                    <span className="text-gold font-black text-2xl">
                      {item.price.toLocaleString()}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => handleBuy(item)}
                    disabled={resources.gold < item.price}
                    className={`w-full py-4 px-6 rounded-xl font-black text-lg transition-all duration-300 ${
                      resources.gold >= item.price
                        ? 'coc-button text-black'
                        : 'coc-button-disabled'
                    }`}
                  >
                    {resources.gold >= item.price ? '🛒 ACQUIRE' : '🔒 LOCKED'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Enhanced Footer */}
        <footer className="mt-20 text-center">
          <div className="glass-card rounded-xl p-6 max-w-md mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-electric/5 via-neon/5 to-gold/5" />
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-electric title-glow">
                THE END
              </h2>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
