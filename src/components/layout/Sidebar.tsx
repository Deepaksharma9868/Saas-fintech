import { LayoutDashboard, ArrowLeftRight, CreditCard, ShieldAlert, BarChart3, Wallet, MessageSquare, Bell } from 'lucide-react';
import { ViewState } from '../../App';

interface SidebarProps {
  activeView: ViewState;
  onViewChange: (view: ViewState) => void;
}

const SIDEBAR_GROUPS = [
  {
    title: 'GENERAL',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'transfers', label: 'Transfers', icon: ArrowLeftRight },
      { id: 'payments', label: 'Payments', icon: CreditCard },
      { id: 'risk', label: 'Risk Monitoring', icon: ShieldAlert },
      { id: 'expenses', label: 'Expense Management', icon: BarChart3 },
    ]
  },
  {
    title: 'PERSONAL',
    items: [
      { id: 'wallet', label: 'Wallet', icon: Wallet },
      { id: 'messages', label: 'Message', icon: MessageSquare },
      { id: 'notifications', label: 'Notification', icon: Bell },
    ]
  }
] as const;

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  return (
    <aside className="w-full lg:w-64 flex flex-col gap-8 py-4">
      {SIDEBAR_GROUPS.map((group) => (
        <div key={group.title} className="flex flex-col gap-4">
          <h3 className="px-4 text-[11px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
            {group.title}
          </h3>
          <div className="flex flex-col gap-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id as ViewState)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive 
                      ? 'bg-white/10 text-brand-primary' 
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-brand-primary' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                  <span className="text-[15px] font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}
