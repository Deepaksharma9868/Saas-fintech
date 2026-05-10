import { ShieldAlert, ShieldCheck, Activity, Eye, Fingerprint, Lock } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function RiskMonitoring() {
  const alerts = [
    { title: 'New Login Detected', location: 'London, UK', device: 'Chrome on Mac', time: '2m ago', severity: 'low' },
    { title: 'Large Transaction', amount: '$45,000', to: 'Swiss Bank', time: '1h ago', severity: 'high' },
    { title: 'API Client Added', client: 'Analytics-V4', time: '5h ago', severity: 'medium' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold">Risk Monitoring</h2>
          <p className="text-zinc-500 text-sm mt-1">Real-time threat detection and security analytics.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">System Secure</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
               <Fingerprint className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Trust Score</p>
          </div>
          <p className="text-2xl font-bold">98/100</p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
               <Eye className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Daily Audits</p>
          </div>
          <p className="text-2xl font-bold">14,205</p>
        </GlassCard>
        <GlassCard className="p-6 text-rose-400 border-rose-500/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
               <ShieldAlert className="w-4 h-4 text-rose-400" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Blocked Attacks</p>
          </div>
          <p className="text-2xl font-bold">124</p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
               <Lock className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Encrypted Nodes</p>
          </div>
          <p className="text-2xl font-bold">42</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-zinc-500 tracking-widest uppercase ml-1">Live Security Feed</h3>
          <GlassCard className="p-0 overflow-hidden divide-y divide-white/5">
            {alerts.map((alert, i) => (
              <div key={i} className="p-6 flex items-start gap-4 hover:bg-white/5 transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  alert.severity === 'high' ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' :
                  alert.severity === 'medium' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                  'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                }`}>
                  {alert.severity === 'high' ? <ShieldAlert className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <h4 className="font-bold text-sm">{alert.title}</h4>
                    <span className="text-[10px] font-bold text-zinc-500">{alert.time}</span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                    {alert.location || alert.client || alert.amount} {alert.device ? `via ${alert.device}` : ''} {alert.to ? `to ${alert.to}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </GlassCard>
        </div>

        <div className="space-y-6">
           <h3 className="text-sm font-bold text-zinc-500 tracking-widest uppercase ml-1">Security Health</h3>
           <GlassCard className="p-8 flex flex-col gap-8">
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-zinc-500">
                    <span>Firewall Status</span>
                    <span className="text-emerald-400">Active</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/5 rounded-full"><div className="w-full h-full bg-emerald-500" /></div>
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-zinc-500">
                    <span>2FA Coverage</span>
                    <span className="text-brand-primary">85%</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/5 rounded-full"><div className="w-[85%] h-full bg-brand-primary" /></div>
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-zinc-500">
                    <span>Data Encryption</span>
                    <span className="text-emerald-400">100%</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/5 rounded-full"><div className="w-full h-full bg-emerald-500" /></div>
              </div>
           </GlassCard>

           <button className="w-full glass-button btn-secondary text-xs font-bold py-4">Download Security Audit</button>
        </div>
      </div>
    </div>
  );
}
