import { CreditCard, Calendar, ShoppingBag, Terminal, DollarSign } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function Payments() {
  const recurring = [
    { name: 'Adobe Creative Cloud', amount: '$52.99', next: 'Nov 12', icon: ShoppingBag },
    { name: 'AWS Cloud Services', amount: '$420.00', next: 'Nov 15', icon: Terminal },
    { name: 'Office Rent', amount: '$2,450.00', next: 'Dec 01', icon: DollarSign },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold">Payments</h2>
          <p className="text-zinc-500 text-sm mt-1">Automate and manage your business payments.</p>
        </div>
        <button className="glass-button btn-primary">Schedule Payment</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <GlassCard className="p-8 bg-gradient-to-br from-white/10 to-transparent">
              <h3 className="text-xl font-bold mb-6">Payment Options</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <button className="p-6 glass-card hover:bg-white/10 transition-all border-white/5 hover:border-brand-primary/50 text-left group">
                    <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                       <CreditCard className="w-5 h-5 text-brand-primary" />
                    </div>
                    <h4 className="font-bold mb-1">Instant Pay</h4>
                    <p className="text-xs text-zinc-500">Pay using your digital wallet instantly.</p>
                 </button>
                 <button className="p-6 glass-card hover:bg-white/10 transition-all border-white/5 hover:border-brand-primary/50 text-left group">
                    <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                       <Calendar className="w-5 h-5 text-purple-400" />
                    </div>
                    <h4 className="font-bold mb-1">Scheduled</h4>
                    <p className="text-xs text-zinc-500">Set up one-time or recurring payments.</p>
                 </button>
              </div>
           </GlassCard>

           <div className="space-y-4">
              <h4 className="text-sm font-bold text-zinc-500 tracking-widest uppercase">Upcoming Payments</h4>
              {recurring.map((item, i) => (
                <GlassCard key={i} className="py-4 px-6 flex items-center justify-between hover:bg-white/5 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/5">
                         <item.icon className="w-5 h-5 text-zinc-400" />
                      </div>
                      <div>
                         <p className="text-sm font-bold">{item.name}</p>
                         <p className="text-[10px] text-zinc-500">Next billing: {item.next}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-sm font-bold">{item.amount}</p>
                      <button className="text-[10px] font-bold text-brand-primary hover:text-white uppercase transition-colors">Manage</button>
                   </div>
                </GlassCard>
              ))}
           </div>
        </div>

        <div className="space-y-6">
           <GlassCard className="p-8 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mb-6">
                 <ShieldCheck className="w-10 h-10 text-brand-primary" />
              </div>
              <h3 className="font-bold mb-2">Verified Secure</h3>
              <p className="text-xs text-zinc-500 leading-relaxed mb-6">Your payments are protected by multi-factor authentication and AES-256 encryption.</p>
              <button className="text-xs font-bold text-zinc-400 hover:text-white transition-colors">Learn about security</button>
           </GlassCard>

           <GlassCard className="p-6 space-y-4">
              <h4 className="font-bold text-sm">Monthly Limit</h4>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                 <div className="w-[65%] h-full bg-brand-primary" />
              </div>
              <div className="flex justify-between text-[10px] font-bold">
                 <span className="text-zinc-500 uppercase">Used: $12k</span>
                 <span className="text-zinc-500 uppercase">Limit: $20k</span>
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
}

import { ShieldCheck } from 'lucide-react';
