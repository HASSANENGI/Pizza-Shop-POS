
import React from 'react';
import { MenuItem, PizzaSize } from '../types';

interface PizzaCardProps {
  item: MenuItem;
  selectedSize: PizzaSize | null;
  isSelected: boolean;
  onSelect: (item: MenuItem, size: PizzaSize) => void;
}

const PizzaCard: React.FC<PizzaCardProps> = ({ item, selectedSize, isSelected, onSelect }) => {
  const isAddon = item.category === 'ADDON';
  const sizes = Object.keys(item.prices) as PizzaSize[];

  return (
    <div 
      onClick={() => !isAddon && !selectedSize && onSelect(item, sizes[0])}
      className={`bg-slate-800/80 rounded-xl border-2 transition-all flex flex-col overflow-hidden group cursor-pointer h-full ${
        isSelected ? 'border-amber-500 bg-slate-800 shadow-xl shadow-amber-900/40' : 'border-slate-800 hover:border-slate-700 hover:bg-slate-800/90'
      }`}
    >
      {/* Compact Image Section */}
      <div className="relative h-24 lg:h-28 w-full overflow-hidden shrink-0">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
        <div className="absolute bottom-1.5 left-3">
          <h3 className="text-xs lg:text-sm font-black text-white uppercase tracking-tighter leading-tight drop-shadow-md truncate max-w-[150px]">
            {item.name}
          </h3>
        </div>
      </div>

      {/* Compact Info Section */}
      <div className="p-2 flex flex-col gap-2 flex-1 justify-between">
        <div className="flex justify-between items-center">
          <div className="text-amber-500 font-black text-sm">
            {selectedSize ? `Rs. ${item.prices[selectedSize]}` : <span className="text-slate-600 text-[9px] font-bold uppercase">Size Required</span>}
          </div>
        </div>

        {/* Dense Sizes Grid */}
        <div className="grid grid-cols-3 gap-1">
          {!isAddon ? (
            sizes.map(size => (
              <button
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(item, size);
                }}
                className={`h-7 text-[9px] font-black rounded border transition-all uppercase flex items-center justify-center ${
                  isSelected && selectedSize === size 
                    ? 'bg-amber-500 border-amber-500 text-slate-900 shadow-sm' 
                    : 'bg-slate-700/50 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                {size}
              </button>
            ))
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(item, 'None');
              }}
              className={`col-span-3 h-8 text-[9px] font-black rounded border-2 transition-all uppercase tracking-widest ${
                isSelected 
                  ? 'bg-amber-500 border-amber-500 text-slate-900 shadow-sm' 
                  : 'bg-slate-700/50 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              Add Extra
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
