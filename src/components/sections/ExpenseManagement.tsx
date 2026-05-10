import { motion } from 'motion/react';
import { BarChart3, TrendingUp, TrendingDown, Wallet, PieChart, Tag, Receipt } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import GlassCard from '../ui/GlassCard';

const data = [
  { name: 'Week 1', food: 400, transport: 240, software: 500, other: 100 },
  { name: 'Week 2', food: 300, transport: 139, software: 480, other: 150 },
  { name: 'Week 3', food: 200, transport: 980, software: 390, other: 300 },
  { name: 'Week 4', food: 278, transport: 390, software: 480, other: 200 },
];

const categoryData = [
  { name: 'Software', value: 12450, color: '#3b82f6' },
  { name: 'Marketing', value: 8900, color: '#10b981' },
  { name: 'Payroll', value: 45000, color: '#8b5cf6' },
  { name: 'Operations', value: 5400, color: '#f59e0b' },
];

export default function ExpenseManagement() {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold">Expense Management</h2>
          <p className="text-zinc-500 text-sm mt-1">Track and optimize your business spending patterns.</p>
        </div>
        <button className="glass-button btn-primary px-6 flex items-center gap-2">
          <Receipt className="w-4 h-4" />
          Add Receipt
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center">
               <Wallet className="w-4 h-4 text-brand-primary" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Monthly Budget</p>
          </div>
          <div className="flex items-baseline gap-2">
             <p className="text-2xl font-bold">$75,000</p>
             <p className="text-[10px] text-zinc-500 font-bold">85% spent</p>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
               <TrendingDown className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Avg. Weekly Exp</p>
          </div>
          <p className="text-2xl font-bold">$12,420</p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
               <Tag className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Top Category</p>
          </div>
          <p className="text-2xl font-bold">Software</p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
               <BarChart3 className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Receipts Scanned</p>
          </div>
          <p className="text-2xl font-bold">245</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="h-[400px] p-8 flex flex-col">
           <h3 className="font-bold mb-8">Weekly Spending Breakdown</h3>
           <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 10 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 10 }} />
                    <Tooltip 
                       contentStyle={{ background: '#051919', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                       itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="software" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="transport" stackId="a" fill="#10b981" />
                    <Bar dataKey="food" stackId="a" fill="#f59e0b" />
                    <Bar dataKey="other" stackId="a" fill="#6366f1" radius={[4, 4, 0, 0]} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </GlassCard>

        <GlassCard className="h-[400px] p-8 flex flex-col">
           <h3 className="font-bold mb-8">Expense Categories</h3>
           <div className="space-y-6">
              {categoryData.map((cat) => (
                <div key={cat.name} className="space-y-2">
                   <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                         <span className="font-bold text-zinc-400 uppercase tracking-widest">{cat.name}</span>
                      </div>
                      <span className="font-bold">${cat.value.toLocaleString()}</span>
                   </div>
                   <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(cat.value / 60000) * 100}%` }}
                        className="h-full" 
                        style={{ backgroundColor: cat.color }}
                      />
                   </div>
                </div>
              ))}
           </div>
           <div className="mt-auto pt-6 border-t border-white/5">
              <button className="w-full text-xs font-bold text-brand-primary uppercase tracking-widest hover:text-white transition-colors">Generate Comprehensive Report</button>
           </div>
        </GlassCard>
      </div>
    </div>
  );
}
