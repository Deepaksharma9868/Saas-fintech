import { motion } from 'motion/react';
import { Filter, Calendar, TrendingUp, TrendingDown, MoreVertical } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, TooltipProps
} from 'recharts';
import GlassCard from '../ui/GlassCard';

const financialData = [
  { name: 'Apr', transfers: 180, payments: 140, risk: 20 },
  { name: 'May', transfers: 240, payments: 190, risk: 35 },
  { name: 'Jun', transfers: 210, payments: 160, risk: 25 },
  { name: 'Jul', transfers: 300, payments: 250, risk: 45 },
  { name: 'Aug', transfers: 260, payments: 220, risk: 30 },
  { name: 'Sep', transfers: 350, payments: 290, risk: 55 },
];

const expenseData = [
  { name: 'Travel', value: 6500, color: '#3b82f6' },
  { name: 'Office Supplies', value: 5200, color: '#10b981' },
  { name: 'Utilities', value: 3800, color: '#f59e0b' },
  { name: 'Other', value: 2200, color: '#6366f1' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900/90 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-xl">
        <p className="text-xs font-bold text-white mb-2">{payload[0].payload.name}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-[10px]">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-zinc-400 capitalize">{entry.name}:</span>
            <span className="text-white font-bold">${entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold">Financial Overview</h2>
          <p className="text-zinc-500 text-sm mt-1">Real-time insights and monitoring for your business.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="glass-button btn-secondary px-4 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Last 6 Months
          </button>
          <button className="w-10 h-10 glass-card p-0 flex items-center justify-center hover:bg-white/10 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 h-[500px] lg:h-[400px] flex flex-col p-6 sm:p-8">
           <div className="flex flex-col sm:flex-row justify-between items-start gap-6 sm:gap-4 mb-8">
               <div className="flex flex-wrap gap-4 sm:gap-8">
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Total Transfers</p>
                    <div className="flex items-baseline gap-2">
                       <span className="text-xl sm:text-2xl font-bold">$238,450</span>
                       <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5"><TrendingUp className="w-2.5 h-2.5" /> +15.8%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Payments Received</p>
                    <div className="flex items-baseline gap-2">
                       <span className="text-xl sm:text-2xl font-bold">$582,300</span>
                       <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5"><TrendingUp className="w-2.5 h-2.5" /> +13.5%</span>
                    </div>
                  </div>
               </div>
               <div className="flex gap-4 shrink-0">
                  <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Transfers</span>
                  </div>
                  <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Payments</span>
                  </div>
               </div>
           </div>
           
           <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={financialData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                       <linearGradient id="colorTransfers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                       </linearGradient>
                       <linearGradient id="colorPayments" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis 
                       dataKey="name" 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fill: '#71717a', fontSize: 10 }}
                       dy={10}
                    />
                    <YAxis 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fill: '#71717a', fontSize: 10 }}
                       tickFormatter={(v) => `$${v}k`}
                       width={40}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                       type="monotone" 
                       dataKey="transfers" 
                       stroke="#3b82f6" 
                       strokeWidth={3}
                       fillOpacity={1} 
                       fill="url(#colorTransfers)" 
                    />
                    <Area 
                       type="monotone" 
                       dataKey="payments" 
                       stroke="#10b981" 
                       strokeWidth={3}
                       fillOpacity={1} 
                       fill="url(#colorPayments)" 
                    />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </GlassCard>

        <GlassCard className="h-[400px] flex flex-col p-8">
           <div className="flex justify-between items-center mb-8">
              <h3 className="font-bold">Expense Breakdown</h3>
              <button className="text-zinc-500 hover:text-white"><MoreVertical className="w-5 h-5" /></button>
           </div>
           
           <div className="flex-1 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                       data={expenseData}
                       cx="50%" cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={8}
                       dataKey="value"
                    >
                       {expenseData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                       ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                 </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center">
                 <span className="text-2xl font-bold">$17,700</span>
                 <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Total Expenses</span>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4 mt-8">
              {expenseData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                   <span className="text-[10px] text-zinc-400 font-medium">{item.name}</span>
                   <span className="text-[10px] text-white font-bold ml-auto">${item.value.toLocaleString()}</span>
                </div>
              ))}
           </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Revenue Overview', val: '$125,800', trend: '+12.3%', up: true },
          { label: 'Risk Activity', val: '2,780', trend: '+10.3%', up: true },
          { label: 'Fraud Alerts', val: '150', trend: '+12.8%', up: true },
          { label: 'Net Volume', val: '$563,550', trend: '-5.2%', up: false },
        ].map((stat, i) => (
           <GlassCard key={i} className="p-6">
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">{stat.label}</p>
              <div className="flex items-baseline justify-between">
                 <span className="text-2xl font-bold">{stat.val}</span>
                 <span className={`text-[10px] font-bold ${stat.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                   {stat.up ? <TrendingUp className="w-3 h-3 inline mr-1" /> : <TrendingDown className="w-3 h-3 inline mr-1" />}
                   {stat.trend}
                 </span>
              </div>
           </GlassCard>
        ))}
      </div>
    </div>
  );
}
