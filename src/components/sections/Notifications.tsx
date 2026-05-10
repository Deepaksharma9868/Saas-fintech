import { Bell, Check, Info, AlertTriangle, MoreHorizontal } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const notifications = [
  { id: 1, title: 'Payment Successful', desc: 'Your payment of $2,450 to Adobe was processed.', time: '2 mins ago', type: 'success', icon: Check },
  { id: 2, title: 'Security Alert', desc: 'New login detected from a different device in London.', time: '1 hour ago', type: 'warning', icon: AlertTriangle },
  { id: 3, title: 'New Report Ready', desc: 'Your October financial summary is now available.', time: '3 hours ago', type: 'info', icon: Info },
  { id: 4, title: 'Card Declined', desc: 'Your card ending in 4421 was declined at Starbucks.', time: 'Yesterday', type: 'error', icon: AlertTriangle },
];

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold">Notifications</h2>
          <p className="text-zinc-500 text-sm mt-1">Stay updated with your account activity and alerts.</p>
        </div>
        <button className="text-xs font-bold text-brand-primary hover:text-white transition-colors uppercase tracking-widest">Mark all as read</button>
      </div>

      <div className="max-w-3xl space-y-4">
        {notifications.map((notif) => {
          const Icon = notif.icon;
          return (
            <GlassCard key={notif.id} className="p-6 flex items-start gap-4 hover:bg-white/5 transition-all group border-white/5 hover:border-white/10">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                notif.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                notif.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                notif.type === 'error' ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' :
                'bg-blue-500/10 border-blue-500/20 text-blue-400'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-base">{notif.title}</h4>
                  <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{notif.time}</span>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed max-w-lg">{notif.desc}</p>
              </div>
              <button className="text-zinc-600 hover:text-white transition-colors p-2 opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </GlassCard>
          );
        })}
      </div>

      <div className="pt-8 border-t border-white/5">
         <button className="w-full py-4 text-center text-sm font-bold text-zinc-500 hover:text-white transition-colors">View All Notification History</button>
      </div>
    </div>
  );
}
