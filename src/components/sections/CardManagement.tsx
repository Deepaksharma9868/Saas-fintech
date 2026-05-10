import { motion } from 'motion/react';
import { Wifi, Plus, ArrowRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function CardManagement() {
  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-display font-bold">Smart Card Management for Modern Finance</h2>
        <p className="text-zinc-500">Control and manage your cards with powerful tools.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <motion.div 
          whileHover={{ scale: 1.02, y: -5 }}
          className="aspect-[1.6/1] rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] border border-white/10 group"
          style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #333333 100%)' }}
        >
          {/* Holographic Overlay Bloom */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative h-full flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
               <div className="flex flex-col">
                 <span className="text-3xl font-display font-bold tracking-tighter italic">FINACI</span>
                 <span className="text-[10px] font-bold tracking-[0.4em] opacity-40 uppercase ml-0.5">Black Platinum</span>
               </div>
               <div className="flex flex-col items-end">
                 <div className="w-14 h-9 bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg flex items-center justify-center">
                    <div className="w-10 h-6 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-sm opacity-50" />
                 </div>
               </div>
            </div>
            
            <div className="space-y-6">
               <p className="text-3xl font-mono tracking-[0.2em] text-white/90">5412 •••• •••• 8890</p>
               <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold">Member Since</p>
                    <p className="text-sm font-medium tracking-wide">2024</p>
                  </div>
                  <div className="text-right">
                    <div className="flex -space-x-4">
                       <div className="w-10 h-10 rounded-full bg-orange-500/80 backdrop-blur-sm shadow-xl" />
                       <div className="w-10 h-10 rounded-full bg-yellow-500/80 backdrop-blur-sm shadow-xl" />
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02, y: -5 }}
          className="aspect-[1.6/1] rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] border border-white/10 group"
          style={{ background: 'linear-gradient(225deg, #053a2f 0%, #001a1a 100%)' }}
        >
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(0,166,153,0.2),transparent_60%)]" />
          
          <div className="relative h-full flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
               <div className="w-12 h-12 bg-emerald-400/10 backdrop-blur-md rounded-2xl border border-emerald-400/20 flex items-center justify-center">
                  <Wifi className="w-6 h-6 text-emerald-400 -rotate-90" />
               </div>
               <span className="text-2xl font-display font-bold tracking-tight">Finaci Elite</span>
            </div>
            
            <div className="space-y-6">
               <div className="flex justify-between items-center">
                 <p className="text-2xl font-mono tracking-widest">•••• •••• •••• 4421</p>
                 <div className="w-12 h-8 bg-white/10 backdrop-blur-md rounded border border-white/10" />
               </div>
               <div className="flex gap-16">
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-emerald-400/60 font-bold">Elite Member</p>
                    <p className="text-base font-bold tracking-tight">DEEPAK SHARMA</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-emerald-400/60 font-bold">Expires</p>
                    <p className="text-base font-bold tracking-tight">12/28</p>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex flex-col items-center gap-8 py-8 border-t border-white/5">
        <div className="text-center">
           <p className="text-sm text-zinc-400">Apply for Your Card Today</p>
           <p className="text-zinc-500 text-sm">Get instant approval and start managing your finances smarter.</p>
        </div>
        <div className="flex gap-4">
           <button className="glass-button btn-primary px-10 py-4 flex items-center gap-2">Apply Now <ArrowRight className="w-4 h-4" /></button>
           <button className="glass-button btn-secondary px-10 py-4">Learn More</button>
           <button className="glass-button bg-white/5 border border-white/10 px-10 py-4">Card Preview</button>
        </div>
      </div>
    </div>
  );
}
