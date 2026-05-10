import { motion } from 'motion/react';
import { CreditCard, LayoutDashboard, Wallet, ShieldCheck, PieChart, Users, ChevronDown, LogIn } from 'lucide-react';
import { ViewState } from '../../App';

interface NavbarProps {
  activeView: ViewState;
  onViewChange: (view: ViewState) => void;
}

const NAV_ITEMS = [
  { id: 'landing', label: 'Products', hasDropdown: true },
  { id: 'loans', label: 'Loan', hasDropdown: true },
  { id: 'cards', label: 'Cards', hasDropdown: true },
  { id: 'resources', label: 'Resources', hasDropdown: true },
  { id: 'pricing', label: 'Pricing', hasDropdown: true },
] as const;

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="48" height="32" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Curving Up Arrow */}
        <path d="M5 50 Q 20 50 30 35" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 35 L 22 35 M 30 35 L 30 43" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Growth Bars */}
        <rect x="42" y="32" width="8" height="18" rx="1.5" fill="white" />
        <rect x="55" y="22" width="8" height="28" rx="1.5" fill="white" />
        <rect x="68" y="10" width="8" height="40" rx="1.5" fill="white" />
        
        {/* Dollar Coin */}
        <circle cx="85" cy="40" r="18" stroke="white" strokeWidth="4" />
        <text x="85" y="49" fill="white" fontFamily="Inter, sans-serif" fontSize="26" fontWeight="700" textAnchor="middle">$</text>
      </svg>
    </div>
  );
}

export default function Navbar({ activeView, onViewChange }: NavbarProps) {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 h-20 flex items-center justify-between px-8 bg-[#051919]/80 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onViewChange('landing')}>
        <Logo />
        <span className="text-2xl font-display font-bold tracking-tight">Finaci<span className="text-brand-primary">$</span></span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewState)}
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-white ${
              activeView === item.id ? 'text-white' : 'text-zinc-400'
            }`}
          >
            {item.label}
            {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-50" />}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => onViewChange('auth')}
          className="glass-button btn-primary shadow-2xl flex items-center gap-2 px-6"
        >
          <LogIn className="w-4 h-4" />
          Sign in
        </button>
      </div>
    </nav>
  );
}
