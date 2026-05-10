import { BookOpen, FileCode, Lightbulb, HelpCircle, ArrowRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function Resources() {
  const resourceCards = [
    { title: 'Financial Guides', desc: 'Access expert financial guides to help you manage cash flow, understand financial strategies, and make smarter business decisions.', icon: BookOpen },
    { title: 'Developer Docs', desc: 'Explore comprehensive developer documentation to integrate our APIs, build secure financial solutions, and scale your applications seamlessly.', icon: FileCode },
    { title: 'Blog & Insights', desc: 'Stay updated with the latest financial trends, industry insights, and expert tips to help you make smarter financial decisions.', icon: Lightbulb },
    { title: 'Help Center', desc: 'Find answers to common questions, troubleshooting guides, and support resources to help you get the most out of our platform.', icon: HelpCircle },
  ];

  return (
    <div className="space-y-12">
       <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-display font-bold">Resources to Help You Make Smarter Financial Decisions</h2>
        <p className="text-zinc-500">Explore guides, insights, and tools designed to help businesses and individuals manage finances more effectively.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {resourceCards.map((res) => {
          const Icon = res.icon;
          return (
            <GlassCard key={res.title} className="p-10 flex flex-col gap-6 group hover:bg-white/10 transition-all duration-300">
               <div className="flex justify-between items-start">
                  <h3 className="text-3xl font-display font-bold max-w-[200px] leading-tight group-hover:text-brand-primary transition-colors">{res.title}</h3>
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all">
                    <Icon className="w-6 h-6 text-zinc-500 group-hover:text-brand-primary transition-colors" />
                  </div>
               </div>
               <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                 {res.desc}
               </p>
            </GlassCard>
          );
        })}
      </div>

      <div className="text-center pt-8">
        <button className="flex items-center gap-2 text-sm font-bold text-zinc-400 hover:text-white transition-colors mx-auto group">
          View All Resources <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
