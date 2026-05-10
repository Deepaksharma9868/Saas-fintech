import { motion } from 'motion/react';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, Clock, MoreHorizontal } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const transactions = [
  { id: 1, name: 'Apple Store', date: 'Oct 24, 2024', amount: -999.00, type: 'send', status: 'Completed' },
  { id: 2, name: 'Deepak Sharma', date: 'Oct 23, 2024', amount: 2500.00, type: 'receive', status: 'Completed' },
  { id: 3, name: 'Amazon Web Services', date: 'Oct 22, 2024', amount: -450.25, type: 'send', status: 'Pending' },
  { id: 4, name: 'Netflix Subscription', date: 'Oct 21, 2024', amount: -15.99, type: 'send', status: 'Completed' },
  { id: 5, name: 'Stripe Payout', date: 'Oct 20, 2024', amount: 12450.00, type: 'receive', status: 'Completed' },
];

export default function Transfers() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold">Transfers</h2>
          <p className="text-zinc-500 text-sm mt-1">Manage and track your global money movements.</p>
        </div>
        <div className="flex gap-3">
          <button className="glass-button btn-primary px-6">Send Money</button>
          <button className="glass-button btn-secondary px-6">Request</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Weekly Sent</p>
          <p className="text-2xl font-bold">$12,450.00</p>
        </GlassCard>
        <GlassCard className="p-6">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Weekly Received</p>
          <p className="text-2xl font-bold">$28,940.00</p>
        </GlassCard>
        <GlassCard className="p-6">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Active Transfers</p>
          <p className="text-2xl font-bold">4</p>
        </GlassCard>
      </div>

      <GlassCard className="p-0 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search transactions..."
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-brand-primary/50 transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#051919]/50 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-white/5">
              <tr>
                <th className="px-6 py-4">Transaction</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tx.type === 'receive' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                        {tx.type === 'receive' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      </div>
                      <span className="text-sm font-semibold">{tx.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400 font-medium">{tx.date}</td>
                  <td className={`px-6 py-4 text-sm font-bold ${tx.type === 'receive' ? 'text-emerald-400' : 'text-white'}`}>
                    {tx.type === 'receive' ? '+' : '-'}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                      tx.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-zinc-500 hover:text-white"><MoreHorizontal className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
