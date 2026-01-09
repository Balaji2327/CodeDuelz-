interface ResourceCounterProps {
  icon: string;
  value: number;
  label: string;
  color: 'gold' | 'neon' | 'electric';
  isAnimating?: boolean;
  animationDelay?: string;
}

export default function ResourceCounter({ 
  icon, 
  value, 
  label, 
  color, 
  isAnimating = false,
  animationDelay = '0s'
}: ResourceCounterProps) {
  const colorClasses = {
    gold: 'text-gold border-gold',
    neon: 'text-neon border-neon',
    electric: 'text-electric border-electric'
  };

  return (
    <div className={`resource-counter rounded-full px-6 py-4 flex items-center gap-3 ${isAnimating ? 'animate-pulse' : ''}`}>
      <span 
        className="text-3xl float-animation" 
        style={{ animationDelay }}
      >
        {icon}
      </span>
      <div className="text-center">
        <div className={`font-black text-xl md:text-2xl ${colorClasses[color]}`}>
          {value.toLocaleString()}
        </div>
        <div className={`text-xs opacity-70 uppercase tracking-wider ${colorClasses[color]}`}>
          {label}
        </div>
      </div>
    </div>
  );
}