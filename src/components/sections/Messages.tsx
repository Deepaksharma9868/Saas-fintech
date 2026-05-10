import { useState } from 'react';
import { Search, Send, User, MoreVertical, Paperclip, Smile } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const chats = [
  { id: 1, name: 'Support Team', lastMessage: 'Your payment was successful.', time: '10:45 AM', unread: 2, online: true },
  { id: 2, name: 'Deepak Sharma', lastMessage: 'Can we review the Q4 budget?', time: '09:20 AM', unread: 0, online: true },
  { id: 3, name: 'Sarah Wilson', lastMessage: 'The report is ready for review.', time: 'Yesterday', unread: 0, online: false },
  { id: 4, name: 'Finance Dept', lastMessage: 'New transaction requires approval.', time: 'Oct 22', unread: 5, online: false },
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState(chats[0]);

  return (
    <div className="h-[calc(100vh-16rem)] flex flex-col md:flex-row gap-6">
       <GlassCard className="w-full md:w-80 flex flex-col p-0 overflow-hidden shrink-0">
          <div className="p-6 border-b border-white/5 bg-white/5">
             <h2 className="text-xl font-bold mb-4 font-display">Messages</h2>
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Search chats..."
                  className="w-full bg-black/20 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-brand-primary/50 transition-colors"
                />
             </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-white/5">
             {chats.map((chat) => (
                <button 
                  key={chat.id}
                  onClick={() => setActiveChat(chat)}
                  className={`w-full p-4 text-left flex items-start gap-4 transition-colors hover:bg-white/5 ${activeChat.id === chat.id ? 'bg-white/5 border-r-2 border-brand-primary' : ''}`}
                >
                   <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                         <User className="w-5 h-5 text-zinc-500" />
                      </div>
                      {chat.online && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#051919]" />}
                   </div>
                   <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                         <h4 className="font-bold text-sm truncate">{chat.name}</h4>
                         <span className="text-[10px] text-zinc-600 font-medium whitespace-nowrap">{chat.time}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 truncate font-medium">{chat.lastMessage}</p>
                   </div>
                   {chat.unread > 0 && (
                     <div className="w-5 h-5 bg-brand-primary text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                        {chat.unread}
                     </div>
                   )}
                </button>
             ))}
          </div>
       </GlassCard>

       <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-md">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                   <User className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                   <h3 className="font-bold text-sm">{activeChat.name}</h3>
                   <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Online</p>
                </div>
             </div>
             <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center hover:bg-white/5 rounded-lg transition-colors text-zinc-400 hover:text-white">
                   <Paperclip className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-white/5 rounded-lg transition-colors text-zinc-400 hover:text-white">
                   <MoreVertical className="w-4 h-4" />
                </button>
             </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-[radial-gradient(circle_at_bottom_right,rgba(0,166,153,0.05),transparent_50%)]">
             <div className="flex gap-4 max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/5 shrink-0 mt-1">
                   <User className="w-4 h-4 text-zinc-500" />
                </div>
                <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-none">
                   <p className="text-sm leading-relaxed text-zinc-300">Hello! Your recent transfer and payment has been successfully processed.</p>
                </div>
             </div>

             <div className="flex gap-4 max-w-[80%] self-end flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center shrink-0 mt-1">
                   <User className="w-4 h-4 text-black" />
                </div>
                <div className="bg-brand-primary text-black p-3 rounded-2xl rounded-tr-none font-medium">
                   <p className="text-sm leading-relaxed">Thank you for the update!</p>
                </div>
             </div>
          </div>

          <div className="p-4 bg-white/5 border-t border-white/10">
             <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type message..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-20 text-sm focus:outline-none focus:border-brand-primary/50 transition-all font-medium"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                   <button className="w-8 h-8 bg-brand-primary text-black rounded-lg flex items-center justify-center hover:bg-brand-primary/80 transition-colors shadow-lg shadow-brand-primary/20">
                      <Send className="w-3.5 h-3.5" />
                   </button>
                </div>
             </div>
          </div>
       </GlassCard>
    </div>
  );
}
