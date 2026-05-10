import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowRight, Apple, Twitter, TrendingUp } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StatBadge from '../ui/StatBadge';

interface HeroProps {
  onGetStarted: () => void;
}

const liveData = [
  { time: '12:00', value: 30 },
  { time: '13:00', value: 45 },
  { time: '14:00', value: 32 },
  { time: '15:00', value: 65 },
  { time: '16:00', value: 48 },
  { time: '17:00', value: 85 },
  { time: '18:00', value: 70 },
];

const salesData = [
  { name: 'USA', value: 40, color: '#3b82f6', growth: '+12.5%' },
  { name: 'Europe', value: 25, color: '#10b981', growth: '+8.2%' },
  { name: 'Asia', value: 20, color: '#8b5cf6', growth: '+15.1%' },
  { name: 'Other', value: 15, color: '#6366f1', growth: '+4.3%' },
];

function GoalSetter({ 
  value, 
  target, 
  onValueChange, 
  onTargetChange 
}: { 
  value: number; 
  target: number; 
  onValueChange: (val: number) => void;
  onTargetChange: (val: number) => void;
}) {
  const [activeField, setActiveField] = useState<'value' | 'target'>('value');

  const adjust = (amount: number) => {
    if (activeField === 'value') onValueChange(Math.max(0, value + amount));
    else onTargetChange(Math.max(1, target + amount));
  };

  return (
    <div className="bg-[#051919]/40 p-4 rounded-2xl border border-white/10 flex flex-col gap-4 backdrop-blur-md">
      <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
        <button 
          onClick={() => setActiveField('value')}
          className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${activeField === 'value' ? 'bg-brand-primary text-black' : 'text-zinc-500 hover:text-white'}`}
        >
          Update Sales
        </button>
        <button 
          onClick={() => setActiveField('target')}
          className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${activeField === 'target' ? 'bg-brand-primary text-black' : 'text-zinc-500 hover:text-white'}`}
        >
          Adjust Goal
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[100, 500, 1000, 5000].map((amount) => (
          <div key={amount} className="flex gap-1">
            <button 
              onClick={() => adjust(amount)}
              className="flex-1 py-2 bg-white/5 hover:bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-bold border border-white/5 hover:border-emerald-500/30 transition-all"
            >
              +{amount / 1000}k
            </button>
            <button 
              onClick={() => adjust(-amount)}
              className="flex-1 py-2 bg-white/5 hover:bg-rose-500/20 text-rose-400 rounded-lg text-[10px] font-bold border border-white/5 hover:border-rose-500/30 transition-all"
            >
              -{amount / 1000}k
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={() => activeField === 'value' ? onValueChange(0) : onTargetChange(10000)}
        className="w-full py-2 bg-white/5 hover:bg-white/10 text-zinc-500 hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-widest border border-white/5 transition-all"
      >
        Reset {activeField}
      </button>
    </div>
  );
}

export default function Hero({ onGetStarted }: HeroProps) {
  const [salesVal, setSalesVal] = useState(24000);
  const [target, setTarget] = useState(32000);
  const percentage = Math.min((salesVal / target) * 100, 100);

  const gaugeData = [
    { value: percentage, color: '#00A699' },
    { value: 100 - percentage, color: 'rgba(255,255,255,0.05)' },
  ];

  return (
    <section className="relative py-12 md:py-20 flex flex-col lg:flex-row gap-16 items-center">
      <div className="flex-1 flex flex-col gap-8 max-w-2xl">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight">
            Real-Time Financial Intelligence for Growing <span className="text-white/40 italic">Companies</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed">
            Transform the way you manage finances with intelligent B2B SaaS solutions that simplify operations, provide real-time insights, and drive profitability.
          </p>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="flex flex-col sm:flex-row items-center gap-4"
        >
          <div className="w-full sm:w-auto relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-brand-primary transition-colors" />
            <input 
              type="email" 
              placeholder="example@deepaksharma.com"
              className="w-full sm:w-80 bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary/50 transition-all"
            />
          </div>
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto glass-button btn-primary flex items-center justify-center gap-2 px-8 py-3.5"
          >
            Start Free <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.4 }}
           className="space-y-4"
        >
          <p className="text-[11px] font-bold tracking-[0.2em] text-zinc-500 uppercase">Or Sign up with:</p>
          <div className="flex items-center gap-4">
            <button className="w-12 h-12 glass-card flex items-center justify-center hover:bg-white/10 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-2.008 4.252-1.144 1.144-2.848 2.044-5.832 2.044-4.632 0-8.248-3.748-8.248-8.248s3.616-8.248 8.248-8.248c2.512 0 4.32 1 5.48 2.072l2.312-2.312c-1.928-1.848-4.52-3.008-7.792-3.008-6.14 0-11.232 4.964-11.232 11s5.092 11 11.232 11c3.568 0 6.136-1.176 8.356-3.484 2.124-2.124 2.896-5.112 2.896-7.512 0-.704-.056-1.392-.16-2.048h-11.092z"/></svg>
            </button>
            <button className="w-12 h-12 glass-card flex items-center justify-center hover:bg-white/10 transition-colors">
              <Apple className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 glass-card flex items-center justify-center hover:bg-white/10 transition-colors">
              <Twitter className="w-5 h-5" fill="currentColor" />
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5">
          <StatBadge label="10m+" sub="Businesses Powered" />
          <StatBadge label="98.99%" sub="Customer Satisfaction" />
          <StatBadge label="$4B+" sub="Transactions Processed" />
        </div>
      </div>

      <div className="flex-1 relative w-full lg:w-auto h-[650px] min-w-[500px]">
        {/* Real-Time Analytics Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ delay: 0.6 }}
          className="absolute top-0 right-0 w-[480px] h-[340px] glass-card p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] z-20 overflow-hidden"
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Real-Time Analytics</p>
              <h4 className="text-lg font-bold">Financial Flux</h4>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">1,207</p>
              <div className="flex items-center justify-end gap-1 text-emerald-400">
                <TrendingUp className="w-3 h-3" />
                <span className="text-xs font-bold">+12.34%</span>
              </div>
            </div>
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={liveData}>
                <defs>
                  <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00A699" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00A699" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#00A699" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#heroGradient)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-4 text-[10px] text-zinc-500 font-bold tracking-widest">
            <span>12:00</span>
            <span>14:00</span>
            <span>16:00</span>
            <span>18:00</span>
            <span className="text-brand-primary">NOW</span>
          </div>
        </motion.div>

        {/* Growth Pie Chart Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute top-[280px] left-0 w-[420px] glass-card p-8 shadow-2xl z-30"
        >
          <h5 className="font-bold mb-6 flex items-center justify-between">
            Region Distribution
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Total Sales</span>
          </h5>
          <div className="flex items-center gap-8">
            <div className="w-32 h-32 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={salesData}
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {salesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-bold leading-none">85%</span>
                <span className="text-[11px] text-zinc-500 font-bold uppercase">Target</span>
              </div>
            </div>
            
            <div className="flex-1 space-y-3">
              {salesData.map((item) => (
                <div key={item.name} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-zinc-400 group-hover:text-white transition-colors">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold">{item.value}%</span>
                    <div className="flex items-center gap-1 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      <TrendingUp className="w-2.5 h-2.5" />
                      <span className="text-[10px] font-bold">
                        {item.growth}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Gauge Calculator Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ delay: 1 }}
          className="absolute bottom-0 right-0 w-[440px] glass-card p-6 shadow-2xl z-40"
        >
          <div className="flex gap-6">
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="flex justify-between w-full mb-1">
                <p className="text-[10px] text-zinc-500 font-bold uppercase">Sales Goal</p>
                <p className="text-[10px] font-bold">${target.toLocaleString()}</p>
              </div>
              <div className="w-full h-32 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={gaugeData}
                      startAngle={180}
                      endAngle={0}
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={0}
                      dataKey="value"
                      stroke="none"
                    >
                      {gaugeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-x-0 bottom-6 flex flex-col items-center">
                  <span className="text-2xl font-bold">{Math.round(percentage)}%</span>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase">Reached</span>
                </div>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-2">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${percentage}%` }}
                   className="h-full bg-brand-primary" 
                 />
              </div>
              <p className="text-[11px] text-zinc-400 mt-3 font-semibold">Current: ${salesVal.toLocaleString()}</p>
            </div>
            <div className="w-44">
               <GoalSetter 
                 value={salesVal} 
                 target={target} 
                 onValueChange={setSalesVal} 
                 onTargetChange={setTarget} 
               />
            </div>
          </div>
        </motion.div>

        {/* Floating Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-20 right-20 w-48 h-48 bg-brand-primary/10 blur-[80px] rounded-full" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full" />
        </div>
      </div>
    </section>
  );
}
