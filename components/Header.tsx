
import React from 'react';
import { Pizza as PizzaIcon, LogOut } from 'lucide-react';

interface HeaderProps {
  onLogout: () => void;
  showLogout?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onLogout, showLogout = true }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 py-4 px-8 flex justify-between items-center shadow-lg sticky top-0 z-50">
      <div className="flex items-center space-x-4">
        <div className="bg-amber-500 p-2 rounded-lg">
          <PizzaIcon className="text-slate-900 w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white uppercase"> Pizza POS and Billing System</h1>
          <p className="text-amber-500 text-xs font-semibold tracking-widest uppercase">Ph no:03351674331</p>
        </div>
      </div>
      
      {showLogout && (
        <button 
          onClick={onLogout}
          className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-slate-800"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      )}
    </header>
  );
};

export default Header;
