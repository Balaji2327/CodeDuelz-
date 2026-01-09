interface ShopItem {
  id: number;
  name: string;
  price: number;
  currency: string;
  rarity: 'legendary' | 'epic' | 'rare' | 'common';
  description: string;
  icon: string;
  category: string;
  stats: Record<string, number>;
}

interface ShopCardProps {
  item: ShopItem;
  index: number;
  canAfford: boolean;
  onBuy: (item: ShopItem) => void;
}

export default function ShopCard({ item, index, canAfford, onBuy }: ShopCardProps) {
  const getRarityStyles = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'rarity-legendary';
      case 'epic': return 'rarity-epic';
      case 'rare': return 'rarity-rare';
      default: return 'rarity-common';
    }
  };

  return (
    <div
      className={`glass-card shop-card rounded-2xl p-6 ${getRarityStyles(item.rarity)}`}
      style={{ animationDelay: `${index * 0.1}s` }}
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
        <div className="text-7xl mb-4 float-animation" style={{ animationDelay: `${index * 0.2}s` }}>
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
          onClick={() => onBuy(item)}
          disabled={!canAfford}
          className={`w-full py-4 px-6 rounded-xl font-black text-lg transition-all duration-300 ${
            canAfford
              ? 'coc-button text-black'
              : 'coc-button-disabled'
          }`}
        >
          {canAfford ? '🛒 ACQUIRE' : '🔒 LOCKED'}
        </button>
      </div>
    </div>
  );
}