import { motion } from 'motion/react';
import { Wallet as WalletIcon, Plus, CreditCard, ArrowUpRight, ArrowDownLeft, LayoutGrid, List } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function Wallet() {
  const assets = [
    { name: 'US Dollar', symbol: 'USD', balance: '45,200.50', change: '+2.4%', color: 'bg-emerald-500' },
    { name: 'Bitcoin', symbol: 'BTC', balance: '1.2450', change: '+5.1%', color: 'bg-orange-500' },
    { name: 'Ethereum', symbol: 'ETH', balance: '14.802', change: '-1.2%', color: 'bg-blue-500' },
    { name: 'Tether', symbol: 'USDT', balance: '12,000.00', change: '0.0%', color: 'bg-emerald-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-3xl font-display font-bold">My Wallet</h2>
          <p className="text-zinc-500 text-sm mt-1">Manage your digital assets and linked cards.</p>
        </div>
        <div className="flex gap-3">
          <button className="glass-button btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Asset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {assets.map((asset) => (
              <GlassCard key={asset.symbol} className="p-6 group hover:bg-white/10 transition-all border-white/10 hover:border-brand-primary/30">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${asset.color} flex items-center justify-center text-white font-bold text-xs shadow-lg group-hover:scale-110 transition-transform`}>
                      {asset.symbol.slice(0, 1)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{asset.name}</h4>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{asset.symbol}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold ${asset.change.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {asset.change}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold truncate">
                    {asset.symbol === 'USD' ? '$' : ''}{asset.balance}
                  </p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Available Balance</p>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="space-y-4">
             <div className="flex items-center justify-between px-2">
                <h4 className="text-sm font-bold text-zinc-500 tracking-widest uppercase">Quick Actions</h4>
             </div>
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Deposit', icon: ArrowDownLeft, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                  { label: 'Withdraw', icon: ArrowUpRight, color: 'text-rose-400', bg: 'bg-rose-500/10' },
                  { label: 'Swap', icon: LayoutGrid, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                  { label: 'Cards', icon: CreditCard, color: 'text-purple-400', bg: 'bg-purple-500/10' },
                ].map((action) => (
                  <button key={action.label} className="glass-card p-4 flex flex-col items-center gap-3 hover:bg-white/10 transition-all border-white/5">
                    <div className={`w-10 h-10 ${action.bg} rounded-xl flex items-center justify-center`}>
                      <action.icon className={`w-5 h-5 ${action.color}`} />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{action.label}</span>
                  </button>
                ))}
             </div>
          </div>
        </div>

        <div className="space-y-6">
           <GlassCard className="p-8 bg-brand-primary text-black flex flex-col items-center text-center shadow-[0_20px_50px_-10px_rgba(0,166,153,0.4)]">
              <div className="w-16 h-16 bg-black/10 rounded-full flex items-center justify-center mb-6 border border-black/10">
                 <WalletIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Total Combined Balance</h3>
              <p className="text-4xl font-display font-bold mb-4">$84,120.25</p>
              <div className="flex items-center gap-2 text-xs font-bold bg-black/10 px-3 py-1 rounded-full mb-8">
                 <TrendingUp className="w-3 h-3" />
                 <span>+12.5% this month</span>
              </div>
              <button className="w-full bg-black text-white hover:bg-zinc-900 glass-button py-4 font-bold text-xs uppercase tracking-widest">Withdraw All Assets</button>
           </GlassCard>

           <GlassCard className="p-6">
              <h4 className="font-bold text-sm mb-4">Market Watch</h4>
              <div className="space-y-4">
                 {[
                   { name: 'BTC/USD', price: '$64,240.21', up: true },
                   { name: 'ETH/USD', price: '$2,450.12', up: false },
                   { name: 'SOL/USD', price: '$145.45', up: true },
                 ].map((coin) => (
                   <div key={coin.name} className="flex justify-between items-center text-xs">
                      <span className="font-bold text-zinc-400">{coin.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{coin.price}</span>
                        {coin.up ? <TrendingUp className="w-3 h-3 text-emerald-400" /> : <TrendingDown className="w-3 h-3 text-rose-400" />}
                      </div>
                   </div>
                 ))}
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
}

import { TrendingUp, TrendingDown } from 'lucide-react';
